import "server-only";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { SignJWT, jwtVerify, errors as joseErrors } from "jose";
import { prisma } from "@/lib/prisma";
import type { AdminRole } from "@/lib/generated/prisma/enums";
import type { AdminProfile, AuthTokens } from "@/types/api";

/**
 * Token auth for the React Native admin app (SOP §7.2).
 * - Access token: HS256 JWT, 15 minutes, signed with ADMIN_JWT_SECRET (separate from AUTH_SECRET).
 * - Refresh token: 256-bit random value, 30 days, stored only as a SHA-256 hash, rotated on every use.
 *   Presenting an already-rotated token revokes every token from that login (token theft signal).
 */

export const ACCESS_TOKEN_TTL_SECONDS = 15 * 60;
const REFRESH_TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const ISSUER = "angika";
const AUDIENCE = "angika-admin-app";

export type AccessTokenClaims = { adminId: string; role: AdminRole };

function secretKey() {
  const secret = process.env.ADMIN_JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("ADMIN_JWT_SECRET must be set to at least 32 characters");
  }
  return new TextEncoder().encode(secret);
}

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export async function signAccessToken({ adminId, role }: AccessTokenClaims) {
  return new SignJWT({ role })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(adminId)
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TOKEN_TTL_SECONDS}s`)
    .sign(secretKey());
}

/** Returns the claims, or null when the token is missing, expired, tampered with or malformed. */
export async function verifyAccessToken(token: string): Promise<AccessTokenClaims | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey(), {
      issuer: ISSUER,
      audience: AUDIENCE,
      algorithms: ["HS256"],
    });
    if (typeof payload.sub !== "string" || typeof payload.role !== "string") return null;
    return { adminId: payload.sub, role: payload.role as AdminRole };
  } catch (error) {
    if (error instanceof joseErrors.JOSEError) return null;
    throw error;
  }
}

async function createRefreshToken(adminId: string, familyId: string, deviceName?: string | null) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_MS);
  await prisma.adminRefreshToken.create({
    data: { adminId, familyId, tokenHash: hashToken(token), deviceName: deviceName ?? null, expiresAt },
  });
  return { token, expiresAt };
}

async function issueTokens(
  admin: { id: string; role: AdminRole },
  familyId: string,
  deviceName?: string | null,
): Promise<AuthTokens> {
  const [accessToken, refresh] = await Promise.all([
    signAccessToken({ adminId: admin.id, role: admin.role }),
    createRefreshToken(admin.id, familyId, deviceName),
  ]);
  return {
    accessToken,
    accessTokenExpiresIn: ACCESS_TOKEN_TTL_SECONDS,
    refreshToken: refresh.token,
    refreshTokenExpiresAt: refresh.expiresAt.toISOString(),
  };
}

/** Starts a new token family after a successful password login. */
export function issueTokensForLogin(admin: { id: string; role: AdminRole }, deviceName?: string) {
  return issueTokens(admin, randomUUID(), deviceName);
}

export type RefreshResult =
  | { ok: true; tokens: AuthTokens; admin: AdminProfile }
  | { ok: false; reason: "invalid" | "expired" | "reused" | "inactive" };

/** Exchanges a refresh token for a new access + refresh token pair (rotation). */
export async function rotateRefreshToken(rawToken: string): Promise<RefreshResult> {
  const now = new Date();
  const stored = await prisma.adminRefreshToken.findUnique({
    where: { tokenHash: hashToken(rawToken) },
    include: { admin: { select: { id: true, name: true, email: true, role: true, isActive: true } } },
  });
  if (!stored) return { ok: false, reason: "invalid" };

  if (stored.revokedAt) {
    // A rotated token was used again: assume it was stolen and end that login everywhere.
    await prisma.adminRefreshToken.updateMany({
      where: { familyId: stored.familyId, revokedAt: null },
      data: { revokedAt: now },
    });
    return { ok: false, reason: "reused" };
  }
  if (stored.expiresAt <= now) return { ok: false, reason: "expired" };
  if (!stored.admin.isActive) {
    await prisma.adminRefreshToken.updateMany({ where: { adminId: stored.adminId, revokedAt: null }, data: { revokedAt: now } });
    return { ok: false, reason: "inactive" };
  }

  // Revoke only if still unrevoked, so two parallel refreshes can't both succeed.
  const { count } = await prisma.adminRefreshToken.updateMany({
    where: { id: stored.id, revokedAt: null },
    data: { revokedAt: now },
  });
  if (count === 0) return { ok: false, reason: "reused" };

  const { admin } = stored;
  const tokens = await issueTokens(admin, stored.familyId, stored.deviceName);
  return { ok: true, tokens, admin: { id: admin.id, name: admin.name, email: admin.email, role: admin.role } };
}

/** Logout: revokes the presented refresh token. Unknown tokens are ignored. */
export async function revokeRefreshToken(rawToken: string) {
  await prisma.adminRefreshToken.updateMany({
    where: { tokenHash: hashToken(rawToken), revokedAt: null },
    data: { revokedAt: new Date() },
  });
}

/** Removes expired or long-revoked tokens. Safe to call occasionally (e.g. on login). */
export async function pruneRefreshTokens(adminId: string) {
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  await prisma.adminRefreshToken.deleteMany({
    where: { adminId, OR: [{ expiresAt: { lt: new Date() } }, { revokedAt: { lt: weekAgo } }] },
  });
}
