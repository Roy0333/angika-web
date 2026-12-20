import { z } from "zod";
import { InventoryReason } from "@/lib/generated/prisma/enums";
import { paginationSchema } from "@/lib/validations/common";

/**
 * POST /api/v1/admin/inventory/adjust. Send exactly one of:
 * - `newQuantity`: set an exact stock count (e.g. after a stock take), or
 * - `changeAmount`: add or remove relative to the current quantity (e.g. +10, -2).
 */
export const stockChangeSchema = z
  .object({
    productId: z.coerce.number().int().positive(),
    newQuantity: z.coerce.number().int("Stock must be a whole number").min(0, "Stock cannot be negative").optional(),
    changeAmount: z.coerce
      .number()
      .int("Change must be a whole number")
      .refine((n) => n !== 0, "Change cannot be zero")
      .optional(),
    reason: z.enum(InventoryReason),
    note: z.string().trim().max(500).optional(),
  })
  .refine((v) => (v.newQuantity === undefined) !== (v.changeAmount === undefined), {
    message: "Send either newQuantity or changeAmount",
    path: ["changeAmount"],
  });

/** GET /api/v1/admin/inventory/movements */
export const movementFilterSchema = paginationSchema.extend({
  productId: z.coerce.number().int().positive().optional(),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export type StockChangeInput = z.infer<typeof stockChangeSchema>;
