import { ApiError, ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { rotateRefreshToken } from "@/lib/admin-auth/tokens";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { refreshTokenSchema } from "@/lib/validations/auth";
import type { LoginResponse } from "@/types/api";

/**
 * POST /api/v1/admin/auth/refresh — { refreshToken } → new token pair.
 * The old refresh token stops working. On 401 the app must log the admin out.
 */
export const POST = route(async (request: Request) => {
  const limit = await rateLimit(`admin-refresh:ip:${clientIp(request.headers)}`, 60, 15 * 60);
  if (!limit.allowed) throw new ApiError(429, "RATE_LIMITED", "Too many requests. Try again later.");

  const { refreshToken } = parseOrThrow(refreshTokenSchema, await readJson(request));
  const result = await rotateRefreshToken(refreshToken);
  if (!result.ok) throw new ApiError(401, "UNAUTHORIZED", "Session expired. Please log in again.");

  return ok<LoginResponse>({ ...result.tokens, admin: result.admin });
});
