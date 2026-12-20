import { ok, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { getDashboard } from "@/lib/admin/dashboard";

/** GET /api/v1/admin/dashboard — stats, recent products and recent stock changes. */
export const GET = route(async (request: Request) => {
  await requireAdminToken(request);
  return ok(await getDashboard());
});
