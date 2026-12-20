import type { NextRequest } from "next/server";
import { intParam, ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { setProductImages } from "@/lib/admin/products";
import { productImagesSchema } from "@/lib/validations/image";

/**
 * PUT /api/v1/admin/products/:id/images — { images: [{ cloudinaryPublicId, altText? }] }
 * The full ordered list: first = main image. Upload new files first with /uploads/sign.
 * Images left out of the list are deleted from the database and Cloudinary.
 */
export const PUT = route(async (request: NextRequest, ctx: RouteContext<"/api/v1/admin/products/[id]/images">) => {
  await requireAdminToken(request);
  const id = intParam((await ctx.params).id);
  const input = parseOrThrow(productImagesSchema, await readJson(request));
  return ok(await setProductImages(id, input));
});
