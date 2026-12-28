"use client";

import { useEffect, useRef } from "react";
import { mergeWishlist } from "@/lib/actions/wishlist";
import { setCustomerState } from "@/hooks/useCustomer";
import { guestWishlist, readGuestWishlistIds } from "@/hooks/useWishlist";
import type { SessionCustomer } from "@/types/customer";

type CustomerSyncProps = { customer: SessionCustomer | null; wishlistIds: number[] };

/**
 * Copies the server-read session into the browser store (renders nothing). When a customer is signed in and this
 * device still holds guest wishlist items, they are merged into the account once and cleared from the device.
 */
export function CustomerSync({ customer, wishlistIds }: CustomerSyncProps) {
  const merging = useRef(false);

  useEffect(() => {
    setCustomerState(customer ? { status: "customer", customer, wishlistIds } : { status: "guest" });
  }, [customer, wishlistIds]);

  const customerId = customer?.id;
  useEffect(() => {
    if (!customerId || merging.current) return;
    const ids = readGuestWishlistIds();
    if (!ids.length) return;
    merging.current = true;
    mergeWishlist(ids)
      .then((result) => {
        if (result.ok) guestWishlist.write([]);
      })
      .finally(() => {
        merging.current = false;
      });
  }, [customerId]);

  return null;
}
