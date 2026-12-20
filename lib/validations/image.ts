import { z } from "zod";

/**
 * Images are uploaded by the admin app straight to Cloudinary with a server signature (SOP §9).
 * The server never receives the file, only the resulting metadata, which it checks here.
 */
export const PRODUCT_IMAGE_FOLDER = "product-catalog/products";
/** Website content images: banners, lookbook, wedding services. */
export const CONTENT_IMAGE_FOLDER = "product-catalog/content";
export const ALLOWED_IMAGE_FORMATS = ["jpg", "jpeg", "png", "webp", "avif", "heic"] as const;
export const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB, enforced by the Cloudinary upload signature
export const MAX_IMAGES_PER_PRODUCT = 10;

/** A Cloudinary public ID inside this project's product folder, e.g. "product-catalog/products/abc123". */
export const productImagePublicIdSchema = z
  .string()
  .trim()
  .max(255)
  .regex(new RegExp(`^${PRODUCT_IMAGE_FOLDER}/[A-Za-z0-9_-]+$`), "Image must be uploaded to the product image folder");

/** A Cloudinary public ID inside this project's content folder, e.g. "product-catalog/content/abc123". */
export const contentImagePublicIdSchema = z
  .string()
  .trim()
  .max(255)
  .regex(new RegExp(`^${CONTENT_IMAGE_FOLDER}/[A-Za-z0-9_-]+$`), "Image must be uploaded to the content image folder");

/** ?purpose= for POST /api/v1/admin/uploads/sign: which folder the upload goes to. */
export const uploadPurposeSchema = z.enum(["product", "content"]).default("product");

const imageInputSchema = z.object({
  /** Existing image ID; omit for a newly uploaded image. */
  id: z.string().min(1).max(64).optional(),
  cloudinaryPublicId: productImagePublicIdSchema,
  altText: z.string().trim().max(200).optional().nullable(),
});

/**
 * PUT /api/v1/admin/products/:id/images — the full, ordered image list.
 * The first image becomes the main image. Images left out are deleted (database and Cloudinary).
 */
export const productImagesSchema = z.object({
  images: z
    .array(imageInputSchema)
    .max(MAX_IMAGES_PER_PRODUCT, `A product can have at most ${MAX_IMAGES_PER_PRODUCT} images`)
    .refine(
      (list) => new Set(list.map((i) => i.cloudinaryPublicId)).size === list.length,
      "Each image can appear only once",
    ),
});

export type ProductImagesInput = z.infer<typeof productImagesSchema>;
