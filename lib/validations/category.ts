import { z } from "zod";
import { slugSchema } from "@/lib/validations/common";

const categoryFields = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  slug: slugSchema,
  description: z
    .string()
    .trim()
    .max(1000)
    .transform((v) => v || null)
    .nullable(),
});

/** POST /api/v1/admin/categories. `slug` is generated from the name when omitted. */
export const categoryCreateSchema = categoryFields.extend({
  slug: slugSchema.optional(),
  description: categoryFields.shape.description.optional(),
});

/** PATCH /api/v1/admin/categories/:id */
export const categoryUpdateSchema = categoryFields
  .partial()
  .refine((v) => Object.keys(v).length > 0, "Send at least one field to update");

export type CategoryCreateInput = z.infer<typeof categoryCreateSchema>;
export type CategoryUpdateInput = z.infer<typeof categoryUpdateSchema>;
