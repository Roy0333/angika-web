import { ok, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";

/** GET /api/v1/admin/auth/me — the signed-in admin's profile. */
export const GET = route(async (request: Request) => {
  return ok(await requireAdminToken(request));
});
