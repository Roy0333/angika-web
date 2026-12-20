import "server-only";
import { v2 as cloudinary } from "cloudinary";
import { CONTENT_IMAGE_FOLDER, PRODUCT_IMAGE_FOLDER } from "@/lib/validations/image";
import type { UploadSignature } from "@/types/api";

/**
 * Server-only Cloudinary client (SOP §9). The API secret never leaves the server.
 * The admin app uploads files straight to Cloudinary with a short-lived signature from
 * getUploadSignature(); the server then verifies the uploaded asset with getImageResource().
 */
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export { CONTENT_IMAGE_FOLDER, PRODUCT_IMAGE_FOLDER };

function requireConfig() {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    throw new Error("Cloudinary environment variables are not set");
  }
  return { cloudName: CLOUDINARY_CLOUD_NAME, apiKey: CLOUDINARY_API_KEY, apiSecret: CLOUDINARY_API_SECRET };
}

/**
 * Signature for one direct upload into the product (default) or content folder. Cloudinary rejects signatures
 * older than one hour. The client must send exactly the signed fields: folder, timestamp.
 */
export function getUploadSignature(folder: string = PRODUCT_IMAGE_FOLDER): UploadSignature {
  const { cloudName, apiKey, apiSecret } = requireConfig();
  const timestamp = Math.round(Date.now() / 1000);
  const signature = cloudinary.utils.api_sign_request({ folder, timestamp }, apiSecret);
  return {
    cloudName,
    apiKey,
    folder,
    timestamp,
    signature,
    uploadUrl: `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
  };
}

export type ImageResource = { publicId: string; secureUrl: string; format: string; bytes: number };

/** Looks up an uploaded image. Returns null when it doesn't exist. */
export async function getImageResource(publicId: string): Promise<ImageResource | null> {
  try {
    const res = (await cloudinary.api.resource(publicId, { resource_type: "image" })) as {
      public_id: string;
      secure_url: string;
      format: string;
      bytes: number;
    };
    return { publicId: res.public_id, secureUrl: res.secure_url, format: res.format, bytes: res.bytes };
  } catch (error) {
    const status = (error as { error?: { http_code?: number } })?.error?.http_code;
    if (status === 404) return null;
    throw error;
  }
}

/** Deletes an image from Cloudinary by its public ID. */
export async function deleteProductImage(publicId: string) {
  await cloudinary.uploader.destroy(publicId, { resource_type: "image", invalidate: true });
}

/** Best-effort delete of several images; failures are logged, not thrown. */
export async function deleteProductImages(publicIds: string[]) {
  const results = await Promise.allSettled(publicIds.map(deleteProductImage));
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[cloudinary] failed to delete ${publicIds[i]}`, r.reason);
  });
}
