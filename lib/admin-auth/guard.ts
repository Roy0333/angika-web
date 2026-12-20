import "server-only";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { ApiError } from "@/lib/api/http";
import { verifyAccessToken } from "@/lib/admin-auth/tokens";
import type { AdminRole } from "@/lib/generated/prisma/enums";
import type { AdminProfile } from "@/types/api";

/**
 * Authenticates a request from the mobile admin app (SOP §7.3).
 * Every /api/v1/admin/* handler (except login and refresh) must call this first.
 *
 * Checks the bearer JWT, then loads the admin so a deactivated account or changed role
 * takes effect immediately instead of when the access token expires.
 * Customer Auth.js session cookies are never accepted here.
 */
export async function requireAdminToken(request: Request, roles?: AdminRole[]): Promise<AdminProfile> {
  await connection(); // always run at request time

  const header = request.headers.get("authorization") ?? "";
  const [scheme, token] = header.split(" ");
  if (scheme?.toLowerCase() !== "bearer" || !token) {
    throw new ApiError(401, "UNAUTHORIZED", "Missing bearer token");
  }

  const claims = await verifyAccessToken(token);
  if (!claims) throw new ApiError(401, "UNAUTHORIZED", "Invalid or expired token");

  const admin = await prisma.admin.findUnique({
    where: { id: claims.adminId },
    select: { id: true, name: true, email: true, role: true, isActive: true },
  });
  if (!admin || !admin.isActive) throw new ApiError(401, "UNAUTHORIZED", "Account is not active");
  if (roles && !roles.includes(admin.role)) throw new ApiError(403, "FORBIDDEN", "You do not have permission");

  return { id: admin.id, name: admin.name, email: admin.email, role: admin.role };
}
