import Link from "next/link";

/** Count bar above the wishlist grid. */
export function WishlistBar({ count }: { count: number }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70 lg:px-5">
      <p className="type-body font-medium text-cocoa-700">
        <strong className="font-bold text-ink">{count}</strong> saved {count === 1 ? "item" : "items"}
      </p>
      <Link href="/cart" className="btn-solid rounded-md px-4 py-2.5">
        Go to cart
      </Link>
    </div>
  );
}

export function WishlistEmpty() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl bg-white px-6 py-14 text-center ring-1 ring-blush-200/70">
      <p className="font-display text-[26px] leading-8 font-semibold text-ink">Nothing saved yet</p>
      <p className="max-w-md type-body text-cocoa-700">
        Tap the heart on any saree or kurti to keep it here for later.
      </p>
      <Link href="/products" className="btn-solid rounded-md px-6 py-3">
        Browse the collection
      </Link>
    </div>
  );
}

export const wishlistGrid = "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

export function WishlistSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading your wishlist" className="flex flex-col gap-6">
      <div className="h-16 animate-pulse rounded-xl bg-white ring-1 ring-blush-200/70" />
      <div className={wishlistGrid}>
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="aspect-[3/5] animate-pulse rounded-xl bg-blush-100" />
        ))}
      </div>
    </div>
  );
}
