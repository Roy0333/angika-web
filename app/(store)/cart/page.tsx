import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import { buildCartWhatsAppUrl } from "@/lib/whatsapp";
import { AccountHeader } from "@/components/account/AccountHeader";
import { CartLine } from "@/components/store/cart/CartLine";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Cart",
  robots: { index: false, follow: false },
};

/**
 * Cart page ("/cart", no login; SOP §8.6 and §12.2). The whole cart goes to WhatsApp in one message.
 * Static UI (SOP §15.1): two hard-coded available items and one out-of-stock item. Phase 9 reads the cart from
 * hooks/use-cart.ts and re-reads names, SKUs, prices and images from the database before building the message.
 * The SKUs below are sample values.
 */
const cartWhatsAppUrl = buildCartWhatsAppUrl(site.whatsapp, [
  {
    name: "Aparajita Neel Jamdani Saree",
    sku: "ANG-SR-1042",
    slug: "aparajita-neel-jamdani-saree",
    quantity: 1,
    unitPrice: 4499,
    imageUrl: "/images/shop/aparajita-neel-jamdani.jpg",
  },
  {
    name: "Sonartari Golden Silk Kurti",
    sku: "ANG-KT-2210",
    slug: "sonartari-golden-silk-kurti",
    quantity: 2,
    unitPrice: 1850,
    imageUrl: "/images/shop/sonartari-golden-silk-kurti.jpg",
  },
]);

const row = "flex items-center justify-between gap-4 type-body text-cocoa-700";

export default function CartPage() {
  return (
    <section aria-labelledby="cart-heading" className="bg-blush-50">
      <AccountHeader
        headingId="cart-heading"
        crumb="Cart"
        title="Your Cart"
        description="Review your picks, then send the whole cart to us on WhatsApp. We'll confirm stock, delivery and payment there."
      />

      <div className="container-page grid items-start gap-8 py-10 lg:grid-cols-[1fr_380px] lg:py-14">
        {/* Items */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="type-body font-medium text-cocoa-700">
              <strong className="font-bold text-ink">3</strong> items in your cart
            </p>
            <button
              type="button"
              className="rounded-md px-3 py-2 text-small leading-4 font-semibold text-cocoa-700 transition-colors hover:bg-blush-100 hover:text-crimson"
            >
              Clear cart
            </button>
          </div>

          <ul aria-label="Cart items" className="flex flex-col gap-4">
            <CartLine
              href="/products/aparajita-neel-jamdani-saree"
              image="/images/shop/aparajita-neel-jamdani.jpg"
              imageAlt="Woman in an indigo Aparajita Neel Jamdani saree"
              label="Dhakai Jamdani"
              title="Aparajita Neel Jamdani Saree"
              provenance="Phulia handloom"
              price="₹4,499"
              quantity={1}
              lineTotal="₹4,499"
            />
            <CartLine
              href="/products/sonartari-golden-silk-kurti"
              image="/images/shop/sonartari-golden-silk-kurti.jpg"
              imageAlt="Woman in a mustard Sonartari silk kurti in a courtyard"
              label="Fusion Kurti"
              title="Sonartari Golden Silk Kurti"
              provenance="Raw silk blend"
              price="₹1,850"
              quantity={2}
              lineTotal="₹3,700"
            />
            <CartLine
              href="/products/bishnupur-baluchari-saree"
              image="/images/shop/bishnupur-baluchari.jpg"
              imageAlt="Close-up of a maroon Baluchari silk saree with gold motifs"
              label="Baluchari Heritage"
              title="Bishnupur Baluchari Silk Saree"
              provenance="Bishnupur silk"
              price="₹6,800"
              quantity={1}
              lineTotal="₹6,800"
              unavailable
            />
          </ul>

          <Link
            href="/products"
            className="self-start pt-2 text-small leading-4 font-semibold text-maroon underline-offset-4 hover:underline"
          >
            ← Continue shopping
          </Link>
        </div>

        {/* Summary */}
        <aside
          aria-labelledby="cart-summary-heading"
          className="flex flex-col gap-5 rounded-xl bg-white p-6 shadow-[0_12px_32px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70 lg:sticky lg:top-32"
        >
          <h2 id="cart-summary-heading" className="font-display text-[22px] leading-[30px] font-semibold text-ink">
            Order summary
          </h2>

          <dl className="flex flex-col gap-3 border-b border-dashed border-blush-300 pb-5">
            <div className={row}>
              <dt>Items sent on WhatsApp</dt>
              <dd className="type-price text-ink">3</dd>
            </div>
            <div className={row}>
              <dt>Subtotal</dt>
              <dd className="type-price text-ink">₹8,199</dd>
            </div>
            <div className={row}>
              <dt>Delivery</dt>
              <dd className="type-small text-cocoa-500">Confirmed on WhatsApp</dd>
            </div>
          </dl>

          <div className="flex items-baseline justify-between gap-4">
            <span className="type-title text-ink">Total</span>
            <span className="font-display text-stat leading-9 font-semibold text-ink">₹8,199</span>
          </div>

          <p className="rounded-md bg-blush-100 px-3 py-2 type-small text-crimson">
            1 out-of-stock item is left out of the message.
          </p>

          {cartWhatsAppUrl && (
            <a
              href={cartWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 rounded-md bg-whatsapp px-6 py-4 type-button text-white shadow-[0_12px_24px_-10px_rgb(18_140_74/0.8)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusty-rose"
            >
              <WhatsAppIcon className="size-5" />
              Send cart on WhatsApp
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}

          <p className="type-small text-cocoa-500">
            Each item&apos;s name, product ID, quantity, price, photo link and page link are added to the message.
            Nothing is charged on the website; you just press send in WhatsApp.
          </p>
        </aside>
      </div>
    </section>
  );
}
