import { z } from "zod";
import { Availability, ProductType, Visibility } from "@/lib/generated/prisma/enums";
import { cuidSchema, paginationSchema, slugSchema } from "@/lib/validations/common";

/** Optional short text: "" or null clears it. */
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((v) => v || null)
    .nullable();

const priceSchema = z.coerce
  .number({ message: "Price must be a number" })
  .min(0, "Price cannot be negative")
  .max(99_999_999.99)
  .multipleOf(0.01, "Price can have at most 2 decimal places");

/** Fields shared by create and update. No defaults here so `.partial()` stays a true partial for PATCH. */
const productFields = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(150),
  slug: slugSchema,
  description: z
    .string()
    .trim()
    .max(5000)
    .transform((v) => v || null)
    .nullable(),
  shortDescription: optionalText(300),
  productType: z.enum(ProductType),
  price: priceSchema,
  /** Original price (MRP), shown struck through. null removes it. */
  compareAtPrice: priceSchema.nullable(),
  styleLabel: optionalText(60),
  origin: optionalText(80),
  badge: optionalText(30),
  styleTip: optionalText(200),
  specs: z
    .array(z.object({ label: z.string().trim().min(1).max(40), value: z.string().trim().min(1).max(120) }))
    .max(12),
  careInstructions: z.array(z.string().trim().min(1).max(200)).max(8),
  /** Lowercase filter tags such as "jamdani", "festive". Duplicates are removed. */
  tags: z
    .array(
      z
        .string()
        .trim()
        .toLowerCase()
        .min(1)
        .max(30)
        .regex(/^[a-z0-9 &-]+$/, "Tags may contain letters, numbers, spaces, & and -"),
    )
    .max(20)
    .transform((list) => [...new Set(list)]),
  /** Display rating maintained by the admin (SOP: no review system yet). */
  ratingValue: z.coerce.number().min(0).max(5).multipleOf(0.1, "Use one decimal place").nullable(),
  ratingCount: z.coerce.number().int().min(0).max(1_000_000).nullable(),
  sku: z
    .string()
    .trim()
    .min(1, "SKU is required")
    .max(64)
    .regex(/^[A-Za-z0-9._-]+$/, "SKU may contain letters, numbers, dot, dash and underscore"),
  /** "" or null removes the category. */
  categoryId: z
    .union([cuidSchema, z.literal("")])
    .transform((v) => v || null)
    .nullable(),
  lowStockThreshold: z.coerce.number().int().min(0).max(1_000_000),
  availability: z.enum(Availability),
  visibility: z.enum(Visibility),
});

/**
 * POST /api/v1/admin/products. `slug` is generated from the name when omitted.
 * `stockQuantity` is the opening stock and is recorded as an INITIAL_STOCK inventory movement.
 */
export const productCreateSchema = productFields.extend({
  slug: slugSchema.optional(),
  description: productFields.shape.description.optional(),
  categoryId: productFields.shape.categoryId.optional(),
  shortDescription: productFields.shape.shortDescription.optional(),
  productType: productFields.shape.productType.default(ProductType.SAREE),
  compareAtPrice: productFields.shape.compareAtPrice.optional(),
  styleLabel: productFields.shape.styleLabel.optional(),
  origin: productFields.shape.origin.optional(),
  badge: productFields.shape.badge.optional(),
  styleTip: productFields.shape.styleTip.optional(),
  specs: productFields.shape.specs.default([]),
  careInstructions: productFields.shape.careInstructions.default([]),
  tags: productFields.shape.tags.default([]),
  ratingValue: productFields.shape.ratingValue.optional(),
  ratingCount: productFields.shape.ratingCount.optional(),
  stockQuantity: z.coerce.number().int("Stock must be a whole number").min(0, "Stock cannot be negative").default(0),
  lowStockThreshold: productFields.shape.lowStockThreshold.default(5),
  availability: productFields.shape.availability.default(Availability.AVAILABLE),
  visibility: productFields.shape.visibility.default(Visibility.HIDDEN),
});

/**
 * PATCH /api/v1/admin/products/:id. Stock is not editable here: use the inventory endpoint
 * so every change is recorded in InventoryMovement.
 */
export const productUpdateSchema = productFields
  .partial()
  .refine((v) => Object.keys(v).length > 0, "Send at least one field to update");

export type ProductCreateInput = z.infer<typeof productCreateSchema>;
export type ProductUpdateInput = z.infer<typeof productUpdateSchema>;

/** Filters for product lists (admin and public). */
export const productFilterSchema = paginationSchema.extend({
  q: z.string().trim().max(100).optional(),
  category: z.string().trim().max(120).optional(),
  type: z.enum(ProductType).optional(),
  /** Comma-separated tags; a product matches when it has any of them. */
  tags: z
    .string()
    .trim()
    .max(300)
    .transform((v) =>
      v
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean),
    )
    .optional(),
  availability: z.enum(Availability).optional(),
  visibility: z.enum(Visibility).optional(),
  stock: z.enum(["IN_STOCK", "LOW_STOCK", "OUT_OF_STOCK"]).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  sort: z.enum(["newest", "price-asc", "price-desc", "name", "updated"]).default("newest"),
});

export type ProductFilters = z.infer<typeof productFilterSchema>;
