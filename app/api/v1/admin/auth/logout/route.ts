import { noContent, parseOrThrow, readJson, route } from "@/lib/api/http";
import { revokeRefreshToken } from "@/lib/admin-auth/tokens";
import { refreshTokenSchema } from "@/lib/validations/auth";

/** POST /api/v1/admin/auth/logout — { refreshToken }. Always 204 so it can't be used to probe tokens. */
export const POST = route(async (request: Request) => {
  const { refreshToken } = parseOrThrow(refreshTokenSchema, await readJson(request));
  await revokeRefreshToken(refreshToken);
  return noContent();
});
