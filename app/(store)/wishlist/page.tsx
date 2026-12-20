import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AccountHeader } from "@/components/account/AccountHeader";
import { ProductCard } from "@/components/store/products/ProductCard";

export const metadata: Metadata = {
  title: "Wishlist",
  robots: { index: false, follow: false },
};

/**
 * Wishlist page ("/wishlist"; no login needed, SOP §8.2). Guests' items live in the browser and are merged into
 * the account wishlist when they log in; customers' items come from the database.
 * Static UI (SOP §15.1): four hard-coded items, one of them no longer available (SOP §6.2: shown without a
 * WhatsApp button), and the guest notice. Phase 8 reads the real wishlist.
 */
export default function WishlistPage() {
  return (
    <section aria-labelledby="wishlist-heading">
      <AccountHeader
        headingId="wishlist-heading"
        crumb="Wishlist"
        title="My Wishlist"
        description="The pieces you've saved. Order one on WhatsApp, or add them to your cart and send them together."
      />

      <div className="container-page py-10 lg:py-14">
        <div className="flex flex-col gap-6">
          {/* Guest notice: shown while not logged in. */}
          <div className="relative flex flex-col gap-4 overflow-hidden rounded-2xl bg-sand-100/70 p-5 ring-1 ring-sand-200 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-maroon shadow-sm ring-1 ring-sand-200">
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="size-5"
                >
                  <path
                    d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"
                    strokeLinejoin="round"
                  />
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

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70 lg:px-5">
            <p className="type-body font-medium text-cocoa-700">
              <strong className="font-bold text-ink">4</strong> saved items
            </p>
            <Link href="/cart" className="btn-solid rounded-md px-4 py-2.5">
              Go to cart
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <ProductCard
              href="/products/aparajita-neel-jamdani-saree"
              image="/images/shop/aparajita-neel-jamdani.jpg"
              imageAlt="Woman in an indigo Aparajita Neel Jamdani saree"
              tag="Bestseller"
              provenance="Phulia handloom"
              label="Dhakai Jamdani"
              rating={{ value: "4.9", count: 48 }}
              title="Aparajita Neel Jamdani Saree"
              price="₹4,499"
              compareAtPrice="₹5,999"
              discount="25% off"
            />
            <ProductCard
              href="/products/sonartari-golden-silk-kurti"
              image="/images/shop/sonartari-golden-silk-kurti.jpg"
              imageAlt="Woman in a mustard Sonartari silk kurti in a courtyard"
              tag="Trending ✦"
              provenance="Raw silk blend"
              label="Fusion Kurti"
              rating={{ value: "4.8", count: 32 }}
              title="Sonartari Golden Silk Kurti"
              price="₹1,850"
              compareAtPrice="₹2,200"
              discount="16% off"
            />
            <ProductCard
              href="/products/kashful-white-mulmul-saree"
              image="/images/shop/kashful-white-mulmul.jpg"
              imageAlt="Woman in a white mulmul saree in a field of kash flowers"
              tag="Bou-ready"
              provenance="Pure mulmul"
              label="Mulmul Saree"
              rating={{ value: "4.7", count: 27 }}
              title="Kashful White Mulmul Saree"
              price="₹3,250"
              compareAtPrice="₹3,999"
              discount="19% off"
            />

            {/* No longer available: greyed out, no WhatsApp or cart button (SOP §6.2). */}
            <article className="flex flex-col rounded-xl bg-white p-4 ring-1 ring-blush-200/60">
              <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-blush-200">
                <Image
                  src="/images/shop/bishnupur-baluchari.jpg"
                  alt="Close-up of a maroon Baluchari silk saree with gold motifs"
                  fill
                  sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover opacity-50 grayscale"
                />
                <span className="absolute inset-x-3 top-3 rounded-md bg-ink/80 px-3 py-1.5 text-center type-label text-white">
                  No longer available
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4 pt-4">
                <div className="flex flex-col gap-1">
                  <p className="text-label font-bold text-cocoa-500 uppercase">Baluchari Heritage</p>
                  <h3 className="truncate type-title text-cocoa-500">Bishnupur Baluchari Silk Saree</h3>
                </div>
                <button
                  type="button"
                  className="btn self-start rounded-md bg-blush-100 px-3.5 py-2 text-crimson hover:bg-blush-200"
                >
                  Remove
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
