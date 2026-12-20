import type { NextRequest } from "next/server";
import { conflict, noContent, parseOrThrow, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { deleteProductImage } from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { productImagePublicIdSchema } from "@/lib/validations/image";

/**
 * DELETE /api/v1/admin/uploads?publicId=... — discard an uploaded image that was never attached
 * (e.g. the admin cancelled the form). Attached images are removed via PUT /products/:id/images.
 */
export const DELETE = route(async (request: NextRequest) => {
  await requireAdminToken(request);
  const publicId = parseOrThrow(productImagePublicIdSchema, request.nextUrl.searchParams.get("publicId") ?? "");
  const attached = await prisma.productImage.findUnique({
    where: { cloudinaryPublicId: publicId },
    select: { id: true },
  });
  if (attached) throw conflict("This image belongs to a product. Remove it from the product instead.");
  await deleteProductImage(publicId);
  return noContent();
});
