"use client";

import { useSyncExternalStore } from "react";
import type { SessionCustomer } from "@/types/customer";

/**
 * Who is signed in, for Client Components (header, hearts). Client Components can't read the session cookie, so
 * the server reads it once (components/store/layout/CustomerSession.tsx) and CustomerSync copies it here.
 * "unknown" means the session hasn't streamed in yet: render a neutral placeholder, not "Log in".
 */
export type CustomerState =
  | { status: "unknown" }
  | { status: "guest" }
  | { status: "customer"; customer: SessionCustomer; wishlistIds: number[] };

const UNKNOWN: CustomerState = { status: "unknown" };
let state: CustomerState = UNKNOWN;
const listeners = new Set<() => void>();

export function setCustomerState(next: CustomerState) {
  state = next;
  listeners.forEach((listener) => listener());
}

/** Replaces the signed-in customer's wishlist IDs (optimistic heart updates). No-op for guests. */
export function setCustomerWishlistIds(update: (ids: number[]) => number[]) {
  if (state.status !== "customer") return;
  setCustomerState({ ...state, wishlistIds: update(state.wishlistIds) });
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

const getSnapshot = () => state;
const getServerSnapshot = () => UNKNOWN;

export function useCustomerState(): CustomerState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** The signed-in customer, or null (guest or not known yet). */
export function useCustomer(): SessionCustomer | null {
  const current = useCustomerState();
  return current.status === "customer" ? current.customer : null;
}

/** Best label for the customer: name, then email, then phone. */
export function customerDisplayName(customer: SessionCustomer) {
  return customer.name || customer.email || customer.phone || "My account";
}

/** One or two initials for the avatar circle. */
export function customerInitials(customer: SessionCustomer) {
  const source = customer.name?.trim() || customer.email || "";
  const words = source.split(/\s+/).filter(Boolean);
  const initials = (words.length > 1 ? words[0][0] + words[1][0] : source.slice(0, 1)).toUpperCase();
  return initials || "★";
}
