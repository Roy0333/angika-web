import { prisma } from "@/lib/prisma";
import { ApiError, ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { DUMMY_HASH, verifyPassword } from "@/lib/auth/password";
import { issueTokensForLogin, pruneRefreshTokens } from "@/lib/admin-auth/tokens";
import { clientIp, rateLimit, resetRateLimit } from "@/lib/rate-limit";
import { adminLoginSchema } from "@/lib/validations/auth";
import type { LoginResponse } from "@/types/api";

/** POST /api/v1/admin/auth/login — { email, password, deviceName? } → tokens + admin profile. */
export const POST = route(async (request: Request) => {
  const input = parseOrThrow(adminLoginSchema, await readJson(request));

  const ip = clientIp(request.headers);
  const emailKey = `admin-login:email:${input.email}`;
  const [byIp, byEmail] = await Promise.all([
    rateLimit(`admin-login:ip:${ip}`, 20, 15 * 60),
    rateLimit(emailKey, 5, 15 * 60),
  ]);
  if (!byIp.allowed || !byEmail.allowed) {
    throw new ApiError(429, "RATE_LIMITED", "Too many login attempts. Try again later.");
  }

  const admin = await prisma.admin.findUnique({ where: { email: input.email } });
  const valid = await verifyPassword(input.password, admin?.passwordHash ?? DUMMY_HASH);
  if (!admin || !valid || !admin.isActive) {
    throw new ApiError(401, "UNAUTHORIZED", "Invalid email or password");
  }

  await resetRateLimit(emailKey);
  await pruneRefreshTokens(admin.id);
  const tokens = await issueTokensForLogin(admin, input.deviceName);

  return ok<LoginResponse>({
    ...tokens,
    admin: { id: admin.id, name: admin.name, email: admin.email, role: admin.role },
  });
});
