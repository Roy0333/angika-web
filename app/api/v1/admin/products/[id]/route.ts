import type { NextRequest } from "next/server";
import { intParam, noContent, ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { deleteProduct, getProduct, updateProduct } from "@/lib/admin/products";
import { productUpdateSchema } from "@/lib/validations/product";

type Ctx = RouteContext<"/api/v1/admin/products/[id]">;

/** GET /api/v1/admin/products/:id — product with all images. */
export const GET = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  return ok(await getProduct(intParam((await ctx.params).id)));
});

/** PATCH /api/v1/admin/products/:id — partial update. Stock changes go through /inventory/adjust. */
export const PATCH = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  const id = intParam((await ctx.params).id);
  const input = parseOrThrow(productUpdateSchema, await readJson(request));
  return ok(await updateProduct(id, input));
});

/** DELETE /api/v1/admin/products/:id — permanent; the product must be ARCHIVED first (409 otherwise). */
export const DELETE = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  await deleteProduct(intParam((await ctx.params).id));
  return noContent();
});
