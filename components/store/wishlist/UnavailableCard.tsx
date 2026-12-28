"use client";

import { useState, useTransition } from "react";
import { removeFromWishlist } from "@/lib/actions/wishlist";
import { removeFromGuestWishlist } from "@/hooks/useWishlist";
import { setCustomerWishlistIds } from "@/hooks/useCustomer";
import { ProductPhoto } from "@/components/shared/ProductPhoto";

type UnavailableCardProps = {
  productId: number;
  /** Null when the product is gone entirely (guest list: we only stored its ID). */
  name: string | null;
  label?: string | null;
  image: { imageUrl: string; altText: string | null } | null;
  /** "account" removes through the Server Action; "guest" from this device. */
  mode: "account" | "guest";
};

/** Wishlist item that is no longer published: greyed out, no WhatsApp or cart button, only Remove (SOP §6.2). */
export function UnavailableCard({ productId, name, label, image, mode }: UnavailableCardProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const title = name ?? "A saved piece";

  const remove = () => {
    if (mode === "guest") return removeFromGuestWishlist(productId);
    setError(null);
    startTransition(async () => {
      const result = await removeFromWishlist(productId);
      if (result.ok) setCustomerWishlistIds((ids) => ids.filter((id) => id !== productId));
      else setError(result.error);
    });
  };

  return (
    <article className="flex flex-col rounded-xl bg-white p-4 ring-1 ring-blush-200/60">
      <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-blush-200">
        <ProductPhoto
          image={image}
          name={title}
          sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
          className="opacity-50 grayscale"
        />
        <span className="absolute inset-x-3 top-3 rounded-md bg-ink/80 px-3 py-1.5 text-center type-label text-white">
          No longer available
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 pt-4">
        <div className="flex flex-col gap-1">
          {label && <p className="text-label font-bold text-cocoa-500 uppercase">{label}</p>}
          <h3 className="truncate type-title text-cocoa-500">{title}</h3>
        </div>
        <button
          type="button"
          onClick={remove}
          disabled={pending}
          className="btn self-start rounded-md bg-blush-100 px-3.5 py-2 text-crimson hover:bg-blush-200 disabled:opacity-60"
        >
          {pending ? "Removing…" : "Remove"}
        </button>
        {error && (
          <p role="alert" className="type-small text-crimson">
            {error}
          </p>
        )}
      </div>
    </article>
  );
}
