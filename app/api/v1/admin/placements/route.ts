import { ok, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { listPlacements } from "@/lib/admin/content";

/** GET /api/v1/admin/placements — every hand-picked product list (home bestsellers, kurtis, sarees, top selling). */
export const GET = route(async (request: Request) => {
  await requireAdminToken(request);
  return ok(await listPlacements());
});
