"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { toWhatsAppProduct } from "@/lib/whatsapp";
import { CART_MAX_QUANTITY } from "@/hooks/useCart";
import { WhatsAppEnquiry } from "@/components/shared/WhatsAppEnquiry";
import { ProductPhoto } from "@/components/shared/ProductPhoto";
import type { ProductCardData } from "@/types/product";

type CartLineProps = {
  /** Current product data from the database; null when it's no longer published. */
  product: ProductCardData | null;
  /** Used for the link when the product is gone. */
  slug: string;
  quantity: number;
  /** Out of stock or no longer published: greyed out and left out of the WhatsApp message (SOP §8.6). */
  unavailable: boolean;
  whatsappNumber: string;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
};

const stepper =
  "flex size-8 items-center justify-center rounded-full text-ink transition-colors hover:bg-white disabled:pointer-events-none disabled:opacity-40";

/** One cart row: photo, details, quantity stepper, line total, and remove / WhatsApp actions. */
export function CartLine({
  product,
  slug,
  quantity,
  unavailable,
  whatsappNumber,
  onQuantityChange,
  onRemove,
}: CartLineProps) {
  const href = `/products/${slug}`;
  const title = product?.name ?? "This piece";
  const label = product?.styleLabel ?? product?.category?.name;

  return (
    <li
      className={`flex gap-4 rounded-xl bg-white p-4 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 sm:gap-5 sm:p-5 ${
        unavailable ? "ring-crimson/25" : "ring-blush-200/70"
      }`}
    >
      <Link
        href={href}
        className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden rounded-lg bg-blush-200 sm:w-28"
        aria-label={title}
      >
        <ProductPhoto
          image={product?.mainImage ?? null}
          name={title}
          sizes="112px"
          className={unavailable ? "opacity-50 grayscale" : ""}
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
          <div className="min-w-0">
            {label && <p className="text-label font-bold text-khaki-700 uppercase">{label}</p>}
            <h3 className={`type-title ${unavailable ? "text-cocoa-500" : "text-ink"}`}>
              {product ? (
                <Link href={href} className="hover:underline">
                  {title}
                </Link>
              ) : (
                title
              )}
            </h3>
            {product?.origin && <p className="type-small text-cocoa-500">{product.origin}</p>}
          </div>
          {product && (
            <p className={`type-price ${unavailable ? "text-cocoa-500 line-through" : "text-ink"}`}>
              {formatPrice(product.price * quantity)}
            </p>
          )}
        </div>

        {unavailable ? (
          <p className="self-start rounded-md bg-blush-200 px-3 py-1.5 type-small font-semibold text-crimson">
            {product
              ? "Out of stock: this item won't be included in your WhatsApp order."
              : "No longer available: this item won't be included in your WhatsApp order."}
          </p>
        ) : (
          product && <p className="type-small text-cocoa-500">{formatPrice(product.price)} each</p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label={`Quantity of ${title}`}
            className={`flex items-center gap-1 rounded-full bg-blush-100 p-1 ring-1 ring-blush-200 ${unavailable ? "opacity-50" : ""}`}
          >
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={unavailable || quantity <= 1}
              onClick={() => onQuantityChange(quantity - 1)}
              className={stepper}
            >
              −
            </button>
            <span aria-live="polite" className="min-w-6 text-center type-price text-ink">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={unavailable || quantity >= CART_MAX_QUANTITY}
              onClick={() => onQuantityChange(quantity + 1)}
              className={stepper}
            >
              +
            </button>
          </div>

          <div className="flex items-center gap-2">
            {!unavailable && product && (
              <WhatsAppEnquiry number={whatsappNumber} name={title} product={toWhatsAppProduct(product)} />
            )}
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remove ${title} from cart`}
              title="Remove from cart"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-crimson text-white shadow-[0_6px_14px_-6px_rgb(147_0_10/0.8)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-oxblood focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusty-rose"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4.5"
              >
                <path d="M4 7h16" />
                <path d="M10 11v6M14 11v6" />
                <path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" />
                <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}
