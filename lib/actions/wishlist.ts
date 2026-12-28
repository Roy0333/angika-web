"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { assertCustomer, UnauthorizedError } from "@/lib/auth/guards";
import type { ActionResult } from "@/types/customer";

/**
 * Customer wishlist Server Actions (SOP §8.2). The customer ID always comes from the session.
 * Wishlist data is never cached, so actions call refresh() to re-render the current page.
 */

const productIdSchema = z.coerce.number().int().positive();

function failure(error: unknown): ActionResult {
  if (error instanceof UnauthorizedError) return { ok: false, error: error.message };
  throw error;
}

/** Adds a published product. Idempotent: adding twice keeps one row. */
export async function addToWishlist(productId: number): Promise<ActionResult> {
  try {
    const customer = await assertCustomer();
    const id = productIdSchema.safeParse(productId);
    if (!id.success) return { ok: false, error: "Invalid product" };

    const product = await prisma.product.findFirst({
      where: { id: id.data, visibility: "PUBLISHED" },
      select: { id: true },
    });
    if (!product) return { ok: false, error: "This product is not available" };

    await prisma.wishlistItem.upsert({
      where: { customerId_productId: { customerId: customer.id, productId: product.id } },
      update: {},
      create: { customerId: customer.id, productId: product.id },
    });
    refresh();
    return { ok: true, message: "Added to wishlist" };
  } catch (error) {
    return failure(error);
  }
}

/** Removes a product. Removing something not in the wishlist is not an error. */
export async function removeFromWishlist(productId: number): Promise<ActionResult> {
  try {
    const customer = await assertCustomer();
    const id = productIdSchema.safeParse(productId);
    if (!id.success) return { ok: false, error: "Invalid product" };

    await prisma.wishlistItem.deleteMany({ where: { customerId: customer.id, productId: id.data } });
    refresh();
    return { ok: true, message: "Removed from wishlist" };
  } catch (error) {
    return failure(error);
  }
}

/** Adds when missing, removes when present. Returns the new state for the heart button. */
export async function toggleWishlist(productId: number): Promise<ActionResult<{ wishlisted: boolean }>> {
  try {
    const customer = await assertCustomer();
    const id = productIdSchema.safeParse(productId);
    if (!id.success) return { ok: false, error: "Invalid product" };

    const { count } = await prisma.wishlistItem.deleteMany({
      where: { customerId: customer.id, productId: id.data },
    });
    if (count > 0) {
      refresh();
      return { ok: true, data: { wishlisted: false } };
    }
    const added = await addToWishlist(id.data);
    return added.ok ? { ok: true, data: { wishlisted: true } } : added;
  } catch (error) {
    return failure(error) as ActionResult<{ wishlisted: boolean }>;
  }
}

const mergeSchema = z.array(productIdSchema).max(50);

/**
 * Adds products saved on this device to the signed-in customer's wishlist (SOP §8.2). verifyOtp already merges
 * the guest list at login; this catches items saved in another tab, or before a login that happened elsewhere.
 * Unknown or unpublished IDs are skipped.
 */
export async function mergeWishlist(productIds: number[]): Promise<ActionResult<{ added: number }>> {
  try {
    const customer = await assertCustomer();
    const ids = mergeSchema.safeParse(productIds);
    if (!ids.success) return { ok: false, error: "Invalid products" };
    if (!ids.data.length) return { ok: true, data: { added: 0 } };

    const products = await prisma.product.findMany({
      where: { id: { in: ids.data }, visibility: "PUBLISHED" },
      select: { id: true },
    });
    const { count } = await prisma.wishlistItem.createMany({
      data: products.map((p) => ({ customerId: customer.id, productId: p.id })),
      skipDuplicates: true,
    });
    if (count > 0) refresh();
    return { ok: true, data: { added: count } };
  } catch (error) {
    return failure(error) as ActionResult<{ added: number }>;
  }
}
