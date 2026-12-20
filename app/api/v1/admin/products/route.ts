import type { NextRequest } from "next/server";
import { ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { createProduct, listProducts } from "@/lib/admin/products";
import { productCreateSchema, productFilterSchema } from "@/lib/validations/product";

/**
 * GET  /api/v1/admin/products — ?q, category (id or slug), availability, visibility, stock, minPrice, maxPrice, sort, page, pageSize.
 *      Archived products are excluded unless visibility=ARCHIVED.
 * POST /api/v1/admin/products — create; opening stock is recorded as INITIAL_STOCK.
 */
export const GET = route(async (request: NextRequest) => {
  await requireAdminToken(request);
  const filters = parseOrThrow(productFilterSchema, Object.fromEntries(request.nextUrl.searchParams));
  const { items, meta } = await listProducts(filters);
  return ok(items, { meta });
});

export const POST = route(async (request: NextRequest) => {
  const admin = await requireAdminToken(request);
  const input = parseOrThrow(productCreateSchema, await readJson(request));
  return ok(await createProduct(input, admin.id), { status: 201 });
});
