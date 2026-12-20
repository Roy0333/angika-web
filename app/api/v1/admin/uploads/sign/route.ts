import type { NextRequest } from "next/server";
import { ok, parseOrThrow, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { CONTENT_IMAGE_FOLDER, PRODUCT_IMAGE_FOLDER, getUploadSignature } from "@/lib/cloudinary";
import { uploadPurposeSchema } from "@/lib/validations/image";

/**
 * POST /api/v1/admin/uploads/sign?purpose=product|content — signature for one direct upload to Cloudinary.
 * "product" (default) uploads to the product folder; "content" to the folder for banners, lookbook and services.
 * The app POSTs the file to `uploadUrl` with file, api_key, timestamp, folder and signature,
 * then sends the returned public_id to PUT /products/:id/images.
 */
export const POST = route(async (request: NextRequest) => {
  await requireAdminToken(request);
  const purpose = parseOrThrow(uploadPurposeSchema, request.nextUrl.searchParams.get("purpose") ?? undefined);
  return ok(getUploadSignature(purpose === "content" ? CONTENT_IMAGE_FOLDER : PRODUCT_IMAGE_FOLDER));
});
