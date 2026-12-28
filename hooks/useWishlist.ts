"use client";

import { useSyncExternalStore, useTransition } from "react";
import { createLocalListStore, toProductId } from "@/lib/local-list-store";
import { toggleWishlist } from "@/lib/actions/wishlist";
import { setCustomerWishlistIds, useCustomerState } from "@/hooks/useCustomer";

/**
 * Wishlist for everyone (SOP §8.2), behind one hook:
 * - guests: product IDs in localStorage ("angika-wishlist", max 50), merged into the account at login;
 * - signed-in customers: the database, through the toggleWishlist Server Action, with an optimistic heart.
 */
export type GuestWishlistEntry = { productId: number; slug: string };

export const WISHLIST_MAX_ITEMS = 50;

function sanitize(value: unknown): GuestWishlistEntry[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<number>();
  const items: GuestWishlistEntry[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== "object") continue;
    const { productId, slug } = entry as Record<string, unknown>;
    const id = toProductId(productId);
    if (!id || seen.has(id) || typeof slug !== "string" || slug.length > 120) continue;
    seen.add(id);
    items.push({ productId: id, slug });
    if (items.length === WISHLIST_MAX_ITEMS) break;
  }
  return items;
}

export const guestWishlist = createLocalListStore<GuestWishlistEntry>("angika-wishlist", sanitize);

/** Product IDs saved on this device, for merging into the account at login. */
export function readGuestWishlistIds(): number[] {
  try {
    return guestWishlist.read().map((i) => i.productId);
  } catch {
    return [];
  }
}

export function removeFromGuestWishlist(productId: number) {
  guestWishlist.write(guestWishlist.read().filter((i) => i.productId !== productId));
}

const serverSnapshot = () => null;

export function useWishlist() {
  const customerState = useCustomerState();
  const guestItems = useSyncExternalStore(guestWishlist.subscribe, guestWishlist.read, serverSnapshot);
  const [pending, startTransition] = useTransition();

  const isCustomer = customerState.status === "customer";
  const ids: number[] = isCustomer ? customerState.wishlistIds : (guestItems?.map((i) => i.productId) ?? []);
  const ready = customerState.status !== "unknown" && (isCustomer || guestItems !== null);

  const has = (productId: number) => ids.includes(productId);

  /** Adds or removes. Resolves to an error message, or null on success. */
  function toggle(productId: number, slug: string): Promise<string | null> {
    if (!isCustomer) {
      const items = guestWishlist.read();
      if (items.some((i) => i.productId === productId)) {
        removeFromGuestWishlist(productId);
      } else {
        if (items.length >= WISHLIST_MAX_ITEMS) {
          return Promise.resolve(`Your wishlist is full (${WISHLIST_MAX_ITEMS} pieces). Remove one to add more.`);
        }
        guestWishlist.write([{ productId, slug }, ...items]);
      }
      return Promise.resolve(null);
    }

    const wasSaved = has(productId);
    setCustomerWishlistIds((current) =>
      wasSaved ? current.filter((id) => id !== productId) : [productId, ...current],
    );
    return new Promise((resolve) => {
      startTransition(async () => {
        const result = await toggleWishlist(productId);
        if (result.ok) return resolve(null);
        // Undo the optimistic change.
        setCustomerWishlistIds((current) =>
          wasSaved ? [productId, ...current.filter((id) => id !== productId)] : current.filter((id) => id !== productId),
        );
        resolve(result.error);
      });
    });
  }

  return { ids, count: ids.length, ready, pending, isCustomer, has, toggle };
}

/** Guest wishlist entries on this device (null on the server and during hydration). */
export function useGuestWishlistItems() {
  return useSyncExternalStore(guestWishlist.subscribe, guestWishlist.read, serverSnapshot);
}
