import { z } from "zod";
import { MessageStatus, PlacementSlot } from "@/lib/generated/prisma/enums";
import { contentImagePublicIdSchema } from "@/lib/validations/image";

/** Admin API inputs for website content (SOP §8.7). Section text itself is validated by lib/content/schemas.ts. */

export const placementSlotSchema = z.enum(PlacementSlot);

/** PUT /api/v1/admin/placements/:slot — the full, ordered product list for the slot. */
export const placementSchema = z.object({
  productIds: z
    .array(z.coerce.number().int().positive())
    .max(24)
    .refine((ids) => new Set(ids).size === ids.length, "Each product can appear only once"),
});

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((v) => v || null)
    .nullable()
    .optional();

const position = z.coerce.number().int().min(0).max(10_000);

export const lookbookCreateSchema = z.object({
  cloudinaryPublicId: contentImagePublicIdSchema,
  altText: z.string().trim().min(3).max(200),
  caption: z.string().trim().min(2).max(120),
  location: optionalText(60),
  wearing: optionalText(80),
  /** Instagram handle; a leading "@" is removed. */
  handle: z
    .string()
    .trim()
    .max(40)
    .transform((v) => v.replace(/^@/, "") || null)
    .pipe(
      z
        .string()
        .regex(/^[A-Za-z0-9._]+$/, "Use letters, numbers, dot and underscore")
        .nullable(),
    )
    .nullable()
    .optional(),
  position: position.optional(),
  isPublished: z.boolean().default(true),
});
export const lookbookUpdateSchema = lookbookCreateSchema
  .partial()
  .refine((v) => Object.keys(v).length > 0, "Send at least one field to update");

export const faqCreateSchema = z.object({
  question: z.string().trim().min(5).max(200),
  answer: z.string().trim().min(5).max(2000),
  position: position.optional(),
  isPublished: z.boolean().default(true),
});
export const faqUpdateSchema = faqCreateSchema
  .partial()
  .refine((v) => Object.keys(v).length > 0, "Send at least one field to update");

export const serviceCreateSchema = z.object({
  name: z.string().trim().min(2).max(80),
  bengaliName: optionalText(80),
  description: z.string().trim().min(5).max(400),
  note: optionalText(60),
  /** null removes the image. */
  cloudinaryPublicId: contentImagePublicIdSchema.nullable().optional(),
  position: position.optional(),
  isPublished: z.boolean().default(true),
});
export const serviceUpdateSchema = serviceCreateSchema
  .partial()
  .refine((v) => Object.keys(v).length > 0, "Send at least one field to update");

/** PUT /api/v1/admin/{lookbook,faqs,services}/order — ids in their new display order. */
export const reorderSchema = z.object({
  ids: z
    .array(z.string().min(1).max(64))
    .max(200)
    .refine((ids) => new Set(ids).size === ids.length, "Each item can appear only once"),
});

export const messageFilterSchema = z.object({
  status: z.enum(MessageStatus).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});
export const messageUpdateSchema = z.object({ status: z.enum(MessageStatus) });

export type LookbookCreateInput = z.infer<typeof lookbookCreateSchema>;
export type LookbookUpdateInput = z.infer<typeof lookbookUpdateSchema>;
export type FaqCreateInput = z.infer<typeof faqCreateSchema>;
export type FaqUpdateInput = z.infer<typeof faqUpdateSchema>;
export type ServiceCreateInput = z.infer<typeof serviceCreateSchema>;
export type ServiceUpdateInput = z.infer<typeof serviceUpdateSchema>;
