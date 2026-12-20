import "server-only";
import { prisma } from "@/lib/prisma";
import { productCardInclude, toProductCard } from "@/lib/db/mappers";
import { getWhatsAppNumber } from "@/lib/db/settings";
import { getOrderUrl } from "@/lib/whatsapp";
import type { WishlistEntry } from "@/types/customer";

/**
 * Customer wishlist reads (SOP §8.2). Per-user data: never wrap these in "use cache".
 * Callers pass the customer ID from the session (lib/auth/guards), never from user input.
 */

export async function getWishlist(customerId: string): Promise<WishlistEntry[]> {
  const [rows, number] = await Promise.all([
    prisma.wishlistItem.findMany({
      where: { customerId },
      orderBy: { createdAt: "desc" },
      include: { product: { include: productCardInclude } },
    }),
    getWhatsAppNumber(),
  ]);

  return rows.map(({ createdAt, product }) => {
    const isPublished = product.visibility === "PUBLISHED";
    const orderable = isPublished && product.availability === "AVAILABLE" && product.stockQuantity > 0;
    const card = toProductCard(product);
    return {
      addedAt: createdAt,
      product: { ...card, sku: product.sku },
      isPublished,
      orderable,
      whatsappUrl: orderable
        ? getOrderUrl(number, {
            name: product.name,
            sku: product.sku,
            slug: product.slug,
            imageUrl: card.mainImage?.imageUrl,
          })
        : null,
    };
  });
}

/** Product IDs in the wishlist, for showing filled hearts on product cards. */
export async function getWishlistProductIds(customerId: string): Promise<number[]> {
  const rows = await prisma.wishlistItem.findMany({ where: { customerId }, select: { productId: true } });
  return rows.map((r) => r.productId);
}

export async function getWishlistCount(customerId: string) {
  return prisma.wishlistItem.count({ where: { customerId, product: { visibility: "PUBLISHED" } } });
}
