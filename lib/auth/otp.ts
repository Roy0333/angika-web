import "server-only";
import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { sendOtp } from "@/lib/msg91";
import type { OtpChannel } from "@/lib/generated/prisma/enums";

/**
 * One-time login codes (SOP §7.1). Codes are random 6-digit numbers stored only as an HMAC (keyed with
 * AUTH_SECRET), valid for 10 minutes, usable once, with at most 5 wrong guesses. Requesting a new code
 * invalidates earlier ones for the same email or phone.
 */

export const OTP_TTL_MS = 10 * 60 * 1000;
export const OTP_MAX_ATTEMPTS = 5;
export const OTP_RESEND_SECONDS = 30;

function hashCode(identifier: string, code: string) {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET is not set");
  return createHmac("sha256", secret).update(`${identifier}:${code}`).digest("hex");
}

export type IssueResult = { ok: true } | { ok: false; retryAfterSeconds: number };

/** Creates and sends a code, unless one was sent less than OTP_RESEND_SECONDS ago. */
export async function issueOtp(channel: OtpChannel, identifier: string): Promise<IssueResult> {
  const last = await prisma.otpCode.findFirst({
    where: { identifier },
    orderBy: { createdAt: "desc" },
    select: { createdAt: true },
  });
  if (last) {
    const waited = (Date.now() - last.createdAt.getTime()) / 1000;
    if (waited < OTP_RESEND_SECONDS) return { ok: false, retryAfterSeconds: Math.ceil(OTP_RESEND_SECONDS - waited) };
  }

  const code = randomInt(0, 1_000_000).toString().padStart(6, "0");
  await prisma.$transaction([
    // Earlier codes stop working, and old rows are cleaned up.
    prisma.otpCode.updateMany({ where: { identifier, consumedAt: null }, data: { consumedAt: new Date() } }),
    prisma.otpCode.deleteMany({ where: { createdAt: { lt: new Date(Date.now() - 24 * 60 * 60 * 1000) } } }),
    prisma.otpCode.create({
      data: { channel, identifier, codeHash: hashCode(identifier, code), expiresAt: new Date(Date.now() + OTP_TTL_MS) },
    }),
  ]);
  await sendOtp(channel, identifier, code);
  return { ok: true };
}

/**
 * Checks a code. On success the code is consumed and the channel is returned; on failure the guess is counted.
 * Never says why a code failed (wrong, expired, used up), so nothing leaks about accounts or codes.
 */
export async function consumeOtp(identifier: string, code: string): Promise<OtpChannel | null> {
  const row = await prisma.otpCode.findFirst({
    where: { identifier, consumedAt: null, expiresAt: { gt: new Date() }, attempts: { lt: OTP_MAX_ATTEMPTS } },
    orderBy: { createdAt: "desc" },
  });
  if (!row) return null;

  const expected = Buffer.from(row.codeHash, "hex");
  const actual = Buffer.from(hashCode(identifier, code), "hex");
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
    await prisma.otpCode.update({ where: { id: row.id }, data: { attempts: { increment: 1 } } });
    return null;
  }

  // Conditional update so two parallel requests can't both use the same code.
  const { count } = await prisma.otpCode.updateMany({
    where: { id: row.id, consumedAt: null },
    data: { consumedAt: new Date() },
  });
  return count === 1 ? row.channel : null;
}
