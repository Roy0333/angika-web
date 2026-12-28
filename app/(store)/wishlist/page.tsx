import { Suspense } from "react";
import type { Metadata } from "next";
import { getCurrentCustomer } from "@/lib/auth/guards";
import { getWishlist } from "@/lib/db/wishlist";
import { getWhatsAppNumber } from "@/lib/db/settings";
import { AccountHeader } from "@/components/account/AccountHeader";
import { ProductCard } from "@/components/store/products/ProductCard";
import { GuestWishlist } from "@/components/store/wishlist/GuestWishlist";
import { UnavailableCard } from "@/components/store/wishlist/UnavailableCard";
import { WishlistBar, WishlistEmpty, WishlistSkeleton, wishlistGrid } from "@/components/store/wishlist/WishlistParts";

export const metadata: Metadata = {
  title: "Wishlist",
  robots: { index: false, follow: false },
};

/**
 * Wishlist page ("/wishlist"; no login needed, SOP §8.2). Signed-in customers see their account wishlist from
 * the database; guests see the pieces saved on this device. Pieces that are no longer published show without
 * WhatsApp or cart buttons (SOP §6.2). The session is read inside <Suspense>.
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
        <Suspense fallback={<WishlistSkeleton />}>
          <WishlistContent />
        </Suspense>
      </div>
    </section>
  );
}

async function WishlistContent() {
  const [customer, whatsappNumber] = await Promise.all([getCurrentCustomer(), getWhatsAppNumber()]);
  if (!customer) return <GuestWishlist whatsappNumber={whatsappNumber} />;

  const entries = await getWishlist(customer.id);
  if (entries.length === 0) return <WishlistEmpty />;

  return (
    <div className="flex flex-col gap-6">
      <WishlistBar count={entries.length} />
      <div className={wishlistGrid}>
        {entries.map(({ product, isPublished }) =>
          isPublished ? (
            <ProductCard key={product.id} product={product} whatsappNumber={whatsappNumber} />
          ) : (
            <UnavailableCard
              key={product.id}
              productId={product.id}
              name={product.name}
              label={product.styleLabel}
              image={product.mainImage}
              mode="account"
            />
          ),
        )}
      </div>
    </div>
  );
}
