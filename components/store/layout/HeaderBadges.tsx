"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";

const badge =
  "absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-xl px-[5px] text-[10px] leading-4 font-bold text-white";

function plural(count: number) {
  return `${count} ${count === 1 ? "item" : "items"}`;
}

/** Header wishlist link with the live count (guest device list or account wishlist). */
export function WishlistLink({ className }: { className: string }) {
  const { count, ready } = useWishlist();
  return (
    <Link href="/wishlist" aria-label={ready ? `Wishlist, ${plural(count)}` : "Wishlist"} className={className}>
      <Image src="/icons/header/wishlist.svg" alt="" width={22} height={22} />
      {ready && count > 0 && <span className={`${badge} bg-oxblood`}>{count}</span>}
    </Link>
  );
}

/** Header cart link with the live number of pieces in the browser cart. */
export function CartLink({ className }: { className: string }) {
  const { count, ready } = useCart();
  return (
    <Link href="/cart" aria-label={ready ? `Cart, ${plural(count)}` : "Cart"} className={className}>
      <Image src="/icons/header/cart.svg" alt="" width={22} height={22} />
      {ready && count > 0 && <span className={`${badge} bg-ink`}>{count}</span>}
    </Link>
  );
}

/** Small count pill for menus; renders nothing at zero. */
export function CountPill({ kind }: { kind: "cart" | "wishlist" }) {
  const cart = useCart();
  const wishlist = useWishlist();
  const count = kind === "cart" ? cart.count : wishlist.count;
  if (count === 0) return null;
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-[10px] font-bold text-white ${kind === "cart" ? "bg-ink" : "bg-oxblood"}`}
    >
      {count}
    </span>
  );
}
