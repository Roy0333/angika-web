import { ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { changeStock } from "@/lib/admin/inventory";
import { stockChangeSchema } from "@/lib/validations/inventory";

/**
 * POST /api/v1/admin/inventory/adjust
 * { productId, reason, note?, newQuantity } to set an exact count, or { ..., changeAmount } for +/- changes.
 * Returns the updated product and the recorded movement.
 */
export const POST = route(async (request: Request) => {
  const admin = await requireAdminToken(request);
  const input = parseOrThrow(stockChangeSchema, await readJson(request));
  return ok(await changeStock(input, admin.id), { status: 201 });
});
