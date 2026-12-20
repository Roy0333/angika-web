import { z } from "zod";

/** Lowercase letters, numbers and single hyphens, e.g. "classic-silver-watch". */
export const slugSchema = z
  .string()
  .trim()
  .min(1, "Slug is required")
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only");

export const cuidSchema = z.string().trim().min(1).max(64);

/** Page/limit query parameters for paginated lists. */
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(12),
});
