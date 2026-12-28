"use client";

import { useSyncExternalStore } from "react";
import { createLocalListStore, toProductId } from "@/lib/local-list-store";

/**
 * Browser cart (no login, SOP §8.6). Only product IDs, slugs and quantities are stored; names, prices and images
 * are always re-read from the database (/api/products/lookup) before showing or sending the cart (SOP §12.2).
 */
export type CartEntry = { productId: number; slug: string; quantity: number };

export const CART_MAX_ITEMS = 20;
export const CART_MAX_QUANTITY = 10;

function sanitize(value: unknown): CartEntry[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<number>();
  const items: CartEntry[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== "object") continue;
    const { productId, slug, quantity } = entry as Record<string, unknown>;
    const id = toProductId(productId);
    if (!id || seen.has(id) || typeof slug !== "string" || slug.length > 120) continue;
    const qty = typeof quantity === "number" && Number.isFinite(quantity) ? Math.round(quantity) : 1;
    seen.add(id);
    items.push({ productId: id, slug, quantity: Math.min(CART_MAX_QUANTITY, Math.max(1, qty)) });
    if (items.length === CART_MAX_ITEMS) break;
  }
  return items;
}

const store = createLocalListStore<CartEntry>("angika-cart", sanitize);

export function addToCart(productId: number, slug: string, quantity = 1) {
  const items = store.read();
  const found = items.find((i) => i.productId === productId);
  store.write(
    found
      ? items.map((i) =>
          i.productId === productId ? { ...i, quantity: Math.min(CART_MAX_QUANTITY, i.quantity + quantity) } : i,
        )
      : [...items, { productId, slug, quantity }],
  );
}

export function setCartQuantity(productId: number, quantity: number) {
  store.write(store.read().map((i) => (i.productId === productId ? { ...i, quantity } : i)));
}

export function removeFromCart(productId: number) {
  store.write(store.read().filter((i) => i.productId !== productId));
}

export function clearCart() {
  store.write([]);
}

const serverSnapshot = () => null;

/** `items` is null on the server and during hydration: show a skeleton then, not "your cart is empty". */
export function useCart() {
  const items = useSyncExternalStore(store.subscribe, store.read, serverSnapshot);
  const count = items?.reduce((sum, i) => sum + i.quantity, 0) ?? 0;
  const isFull = (items?.length ?? 0) >= CART_MAX_ITEMS;
  return {
    items,
    ready: items !== null,
    count,
    isFull,
    has: (productId: number) => items?.some((i) => i.productId === productId) ?? false,
    add: addToCart,
    setQuantity: setCartQuantity,
    remove: removeFromCart,
    clear: clearCart,
  };
}
