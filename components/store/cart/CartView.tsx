"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { isOrderable } from "@/lib/inventory";
import { buildCartWhatsAppUrl, type CartMessageItem } from "@/lib/whatsapp";
import { useCart } from "@/hooks/useCart";
import { useProductLookup } from "@/hooks/useProductLookup";
import { CartLine } from "@/components/store/cart/CartLine";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

const row = "flex items-center justify-between gap-4 type-body text-cocoa-700";

/**
 * Cart contents and summary (SOP §8.6, §12.2). The cart in localStorage holds only IDs and quantities; names,
 * prices and images are re-read from the database before anything is shown or sent. Items that are no longer
 * published or are out of stock are greyed out and left out of the total and the WhatsApp message.
 */
export function CartView({ whatsappNumber }: { whatsappNumber: string }) {
  const cart = useCart();
  const { products, loading, error, retry } = useProductLookup(cart.items?.map((i) => i.productId) ?? null);

  if (!cart.ready || (loading && (cart.items?.length ?? 0) > 0)) return <CartSkeleton />;

  const items = cart.items ?? [];
  if (items.length === 0) {
    return (
      <div className="container-page py-16">
        <div className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-2xl bg-white px-6 py-14 text-center ring-1 ring-blush-200/70">
          <p className="font-display text-[26px] leading-8 font-semibold text-ink">Your cart is empty</p>
          <p className="type-body text-cocoa-700">
            Add sarees and kurtis you love, then send them to us together on WhatsApp.
          </p>
          <Link href="/products" className="btn-solid rounded-md px-6 py-3">
            Start shopping
          </Link>
        </div>
      </div>
    );
  }

  const lines = items.map((item) => {
    const product = products.get(item.productId) ?? null;
    return { item, product, unavailable: !product || !isOrderable(product) };
  });
  const available = lines.filter((l) => !l.unavailable && l.product);
  const unavailableCount = lines.length - available.length;
  const pieces = available.reduce((sum, l) => sum + l.item.quantity, 0);
  const total = available.reduce((sum, l) => sum + l.item.quantity * (l.product?.price ?? 0), 0);

  const messageItems: CartMessageItem[] = available.map(({ item, product }) => ({
    name: product!.name,
    sku: product!.sku,
    slug: product!.slug,
    quantity: item.quantity,
    unitPrice: product!.price,
    imageUrl: product!.mainImage?.imageUrl,
  }));
  const whatsappUrl = messageItems.length && !error ? buildCartWhatsAppUrl(whatsappNumber, messageItems) : null;

  return (
    <div className="container-page grid items-start gap-8 py-10 lg:grid-cols-[1fr_380px] lg:py-14">
      {/* Items */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="type-body font-medium text-cocoa-700">
            <strong className="font-bold text-ink">{cart.count}</strong> {cart.count === 1 ? "item" : "items"} in your
            cart
          </p>
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Remove everything from your cart?")) cart.clear();
            }}
            className="rounded-md px-3 py-2 text-small leading-4 font-semibold text-cocoa-700 transition-colors hover:bg-blush-100 hover:text-crimson"
          >
            Clear cart
          </button>
        </div>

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

        <ul aria-label="Cart items" className="flex flex-col gap-4">
          {lines.map(({ item, product, unavailable }) => (
            <CartLine
              key={item.productId}
              product={product}
              slug={item.slug}
              quantity={item.quantity}
              unavailable={error ? false : unavailable}
              whatsappNumber={whatsappNumber}
              onQuantityChange={(quantity) => cart.setQuantity(item.productId, quantity)}
              onRemove={() => cart.remove(item.productId)}
            />
          ))}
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
            <dd className="type-price text-ink">{pieces}</dd>
          </div>
          <div className={row}>
            <dt>Subtotal</dt>
            <dd className="type-price text-ink">{formatPrice(total)}</dd>
          </div>
          <div className={row}>
            <dt>Delivery</dt>
            <dd className="type-small text-cocoa-500">Confirmed on WhatsApp</dd>
          </div>
        </dl>

        <div className="flex items-baseline justify-between gap-4">
          <span className="type-title text-ink">Total</span>
          <span className="font-display text-stat leading-9 font-semibold text-ink">{formatPrice(total)}</span>
        </div>

        {unavailableCount > 0 && !error && (
          <p className="rounded-md bg-blush-100 px-3 py-2 type-small text-crimson">
            {unavailableCount} unavailable {unavailableCount === 1 ? "item is" : "items are"} left out of the message.
          </p>
        )}

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 rounded-md bg-whatsapp px-6 py-4 type-button text-white shadow-[0_12px_24px_-10px_rgb(18_140_74/0.8)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusty-rose"
          >
            <WhatsAppIcon className="size-5" />
            Send cart on WhatsApp
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : (
          <p className="rounded-md bg-sand-100 px-3 py-2 type-small text-cocoa-700">
            {messageItems.length === 0
              ? "Nothing in your cart can be ordered right now."
              : "WhatsApp ordering isn't available right now. Please try again later."}
          </p>
        )}

        <p className="type-small text-cocoa-500">
          Each item&apos;s name, product ID, quantity, price, photo link and page link are added to the message. Nothing
          is charged on the website; you just press send in WhatsApp.
        </p>
      </aside>
    </div>
  );
}

function CartSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading your cart"
      className="container-page grid items-start gap-8 py-10 lg:grid-cols-[1fr_380px] lg:py-14"
    >
      <div className="flex flex-col gap-4">
        {Array.from({ length: 2 }, (_, i) => (
          <div key={i} className="h-40 animate-pulse rounded-xl bg-white ring-1 ring-blush-200/70" />
        ))}
      </div>
      <div className="h-80 animate-pulse rounded-xl bg-white ring-1 ring-blush-200/70" />
    </div>
  );
}
