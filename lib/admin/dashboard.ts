import "server-only";
import { prisma } from "@/lib/prisma";
import { adminProductListInclude, movementInclude, toAdminMovement, toAdminProductListItem } from "@/lib/admin/mappers";
import { stockWhere } from "@/lib/admin/products";
import { countNewMessages } from "@/lib/admin/messages";
import type { DashboardResponse } from "@/types/api";

/** Live figures for the admin app dashboard (SOP §10.2). Not cached. Archived products are excluded. */
export async function getDashboard(): Promise<DashboardResponse> {
  const notArchived = { visibility: { not: "ARCHIVED" as const } };

  const [total, available, lowStock, outOfStock, hidden, recentProducts, recentMovements, newMessages] =
    await Promise.all([
      prisma.product.count({ where: notArchived }),
      prisma.product.count({ where: { ...notArchived, availability: "AVAILABLE", stockQuantity: { gt: 0 } } }),
      prisma.product.count({ where: { ...notArchived, ...stockWhere("LOW_STOCK") } }),
      prisma.product.count({ where: { ...notArchived, ...stockWhere("OUT_OF_STOCK") } }),
      prisma.product.count({ where: { visibility: "HIDDEN" } }),
      prisma.product.findMany({
        where: notArchived,
        orderBy: { createdAt: "desc" },
        take: 5,
        include: adminProductListInclude,
      }),
      prisma.inventoryMovement.findMany({ orderBy: { createdAt: "desc" }, take: 10, include: movementInclude }),
      countNewMessages(),
    ]);

  return {
    stats: {
      totalProducts: total,
      availableProducts: available,
      lowStockProducts: lowStock,
      outOfStockProducts: outOfStock,
      hiddenProducts: hidden,
      newMessages,
    },
    recentProducts: recentProducts.map(toAdminProductListItem),
    recentMovements: recentMovements.map(toAdminMovement),
  };
}
