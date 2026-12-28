import "server-only";
import { after } from "next/server";
import { prisma } from "@/lib/prisma";
import { getStockStatus } from "@/lib/inventory";
import { notifyAdmins } from "@/lib/admin/push";
import { ApiError, notFound } from "@/lib/api/http";
import { adminProductListInclude, movementInclude, toAdminMovement, toAdminProductListItem } from "@/lib/admin/mappers";
import { stockWhere } from "@/lib/admin/products";
import { revalidateProducts } from "@/lib/admin/revalidate";
import type { StockChangeInput } from "@/lib/validations/inventory";

/** Inventory management for the admin API (SOP §8.3). */

/**
 * Changes stock and writes the InventoryMovement row in one transaction (AGENTS.md rule).
 * The row is locked with SELECT ... FOR UPDATE so two simultaneous adjustments can't lose an update.
 */
export async function changeStock(input: StockChangeInput, adminId: string) {
  const result = await prisma.$transaction(async (tx) => {
    const locked = await tx.$queryRaw<{ stockQuantity: number; slug: string }[]>`
      SELECT "stockQuantity", "slug" FROM "Product" WHERE "id" = ${input.productId} FOR UPDATE`;
    const current = locked[0];
    if (!current) throw notFound("Product");

    const previousQuantity = current.stockQuantity;
    const newQuantity = input.newQuantity ?? previousQuantity + (input.changeAmount ?? 0);
    if (newQuantity < 0) {
      throw new ApiError(422, "VALIDATION_ERROR", "Stock cannot go below zero", {
        changeAmount: [`Only ${previousQuantity} in stock`],
      });
    }
    if (newQuantity === previousQuantity) {
      throw new ApiError(422, "VALIDATION_ERROR", "Stock is already at that quantity", {
        newQuantity: ["No change"],
      });
    }

    const product = await tx.product.update({
      where: { id: input.productId },
      data: { stockQuantity: newQuantity },
      include: adminProductListInclude,
    });
    const movement = await tx.inventoryMovement.create({
      data: {
        productId: input.productId,
        previousQuantity,
        newQuantity,
        changeAmount: newQuantity - previousQuantity,
        reason: input.reason,
        note: input.note || null,
        adminId,
      },
      include: movementInclude,
    });
    return { product, movement };
  });

  revalidateProducts(result.product.slug);

  // Notify the admin app when stock drops into "low" or "out of stock" (not on every change).
  const { product } = result;
  const before = getStockStatus(result.movement.previousQuantity, product.lowStockThreshold);
  const now = getStockStatus(product.stockQuantity, product.lowStockThreshold);
  if (now !== "IN_STOCK" && now !== before && product.visibility !== "ARCHIVED") {
    after(() =>
      notifyAdmins({
        title: now === "OUT_OF_STOCK" ? `Out of stock: ${product.name}` : `Low stock: ${product.name}`,
        body:
          now === "OUT_OF_STOCK"
            ? `${product.sku} has no stock left.`
            : `Only ${product.stockQuantity} left of ${product.sku} (alert at ${product.lowStockThreshold}).`,
        data: { type: "stock_alert", productId: product.id, stockStatus: now },
      }),
    );
  }

  return { product: toAdminProductListItem(result.product), movement: toAdminMovement(result.movement) };
}

/** Low-stock and out-of-stock products (not archived), lowest stock first. */
export async function getStockAlerts(limit = 50) {
  const base = { visibility: { not: "ARCHIVED" as const } };
  const [lowStock, outOfStock] = await Promise.all([
    prisma.product.findMany({
      where: { ...base, ...stockWhere("LOW_STOCK") },
      include: adminProductListInclude,
      orderBy: [{ stockQuantity: "asc" }, { name: "asc" }],
      take: limit,
    }),
    prisma.product.findMany({
      where: { ...base, ...stockWhere("OUT_OF_STOCK") },
      include: adminProductListInclude,
      orderBy: { updatedAt: "desc" },
      take: limit,
    }),
  ]);
  return { lowStock: lowStock.map(toAdminProductListItem), outOfStock: outOfStock.map(toAdminProductListItem) };
}

export async function listMovements(filters: { page: number; pageSize: number; productId?: number }) {
  const where = filters.productId ? { productId: filters.productId } : {};
  const [rows, total] = await prisma.$transaction([
    prisma.inventoryMovement.findMany({
      where,
      include: movementInclude,
      orderBy: { createdAt: "desc" },
      skip: (filters.page - 1) * filters.pageSize,
      take: filters.pageSize,
    }),
    prisma.inventoryMovement.count({ where }),
  ]);
  return {
    items: rows.map(toAdminMovement),
    meta: {
      page: filters.page,
      pageSize: filters.pageSize,
      total,
      pageCount: Math.max(1, Math.ceil(total / filters.pageSize)),
    },
  };
}
