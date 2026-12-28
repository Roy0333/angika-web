"use client";

import Link from "next/link";
import { useGuestWishlistItems } from "@/hooks/useWishlist";
import { useProductLookup } from "@/hooks/useProductLookup";
import { ProductCard } from "@/components/store/products/ProductCard";
import { UnavailableCard } from "@/components/store/wishlist/UnavailableCard";
import { WishlistBar, WishlistEmpty, WishlistSkeleton, wishlistGrid } from "@/components/store/wishlist/WishlistParts";

/**
 * Wishlist for visitors who aren't logged in (SOP §8.2): saved on this device, product data re-read from the
 * database. Logging in merges these pieces into the account.
 */
export function GuestWishlist({ whatsappNumber }: { whatsappNumber: string }) {
  const items = useGuestWishlistItems();
  const { products, loading, error, retry } = useProductLookup(items?.map((i) => i.productId) ?? null);

  return (
    <div className="flex flex-col gap-6">
      {/* Guest notice */}
      <div className="relative flex flex-col gap-4 overflow-hidden rounded-2xl bg-sand-100/70 p-5 ring-1 ring-sand-200 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-maroon shadow-sm ring-1 ring-sand-200">
            <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
              <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="flex flex-col gap-1">
            <p className="type-title text-ink">Saved on this device</p>
            <p className="type-small text-cocoa-700">
              You don&apos;t need an account to keep a wishlist. Log in with your email or phone to keep it on every
              device; your saved pieces come with you.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link href="/login?callbackUrl=/wishlist" className="btn-solid rounded-lg px-4 py-2.5">
            Log in
          </Link>
          <Link
            href="/register?callbackUrl=/wishlist"
            className="btn rounded-lg bg-white px-4 py-2.5 text-ink ring-1 ring-blush-200 hover:bg-blush-50"
          >
            Sign up
          </Link>
        </div>
      </div>

      {items === null || (loading && items.length > 0) ? (
        <WishlistSkeleton />
      ) : items.length === 0 ? (
        <WishlistEmpty />
      ) : (
        <>
          <WishlistBar count={items.length} />
          {error && (
            <p
              role="alert"
              className="flex flex-wrap items-center gap-3 rounded-md bg-blush-100 px-4 py-3 type-small text-crimson"
            >
              {error}
              <button type="button" onClick={retry} className="font-semibold underline">
                Try again
              </button>
            </p>
          )}
          <div className={wishlistGrid}>
            {items.map((item) => {
              const product = products.get(item.productId);
              return product ? (
                <ProductCard key={item.productId} product={product} whatsappNumber={whatsappNumber} />
              ) : error ? null : (
                <UnavailableCard
                  key={item.productId}
                  productId={item.productId}
                  name={null}
                  image={null}
                  mode="guest"
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
