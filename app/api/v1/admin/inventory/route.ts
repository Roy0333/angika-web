import { ok, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { getStockAlerts } from "@/lib/admin/inventory";

/** GET /api/v1/admin/inventory — { lowStock, outOfStock } product lists. */
export const GET = route(async (request: Request) => {
  await requireAdminToken(request);
  return ok(await getStockAlerts());
});
