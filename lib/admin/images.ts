import "server-only";
import { ApiError } from "@/lib/api/http";
import { getImageResource } from "@/lib/cloudinary";
import { ALLOWED_IMAGE_FORMATS, MAX_IMAGE_SIZE_BYTES } from "@/lib/validations/image";

/**
 * Checks that an image the admin app uploaded straight to Cloudinary exists, is an allowed format and within the
 * size limit, and returns its secure URL. URLs are always read from Cloudinary, never trusted from the client.
 */
export async function verifyUploadedImage(publicId: string, field = "image"): Promise<string> {
  const res = await getImageResource(publicId);
  const fields = { [field]: [`Image ${publicId} is invalid`] };
  if (!res) throw new ApiError(422, "VALIDATION_ERROR", "The image was not found in Cloudinary", fields);
  if (!(ALLOWED_IMAGE_FORMATS as readonly string[]).includes(res.format.toLowerCase())) {
    throw new ApiError(422, "VALIDATION_ERROR", "Only JPEG, PNG, WebP, AVIF or HEIC images are allowed", fields);
  }
  if (res.bytes > MAX_IMAGE_SIZE_BYTES) {
    throw new ApiError(422, "VALIDATION_ERROR", "Images must be 10 MB or smaller", fields);
  }
  return res.secureUrl;
}
