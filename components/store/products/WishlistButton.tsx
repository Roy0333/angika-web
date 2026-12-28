"use client";

import { useState } from "react";
import { useWishlist } from "@/hooks/useWishlist";

type WishlistButtonProps = {
  productId: number;
  slug: string;
  name: string;
  /** "icon": round heart on a product photo. "text": heart + label, for the product page. */
  variant?: "icon" | "text";
  className?: string;
};

function Heart({ filled, className }: { filled: boolean; className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill={filled ? "currentColor" : "none"}>
      <path
        d="M12 20.5s-7.5-4.6-7.5-10.6A4.4 4.4 0 0 1 12 7.2a4.4 4.4 0 0 1 7.5 2.7c0 6-7.5 10.6-7.5 10.6Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Heart toggle for the wishlist: works for guests (saved on this device) and signed-in customers (SOP §8.2). */
export function WishlistButton({ productId, slug, name, variant = "icon", className = "" }: WishlistButtonProps) {
  const wishlist = useWishlist();
  const [error, setError] = useState<string | null>(null);
  const saved = wishlist.has(productId);

  const onClick = async () => {
    setError(null);
    const message = await wishlist.toggle(productId, slug);
    if (message) setError(message);
  };

  if (variant === "text") {
    return (
      <div className={`flex flex-col gap-1 ${className}`}>
        <button
          type="button"
          onClick={onClick}
          disabled={!wishlist.ready}
          aria-pressed={saved}
          className="flex items-center justify-center gap-2 self-start rounded-lg px-3 py-2 text-small leading-4 font-semibold text-maroon transition-colors hover:bg-blush-100 disabled:opacity-60"
        >
          <Heart filled={saved} className="size-[18px] text-oxblood" />
          {saved ? "Saved to wishlist" : "Add to wishlist"}
        </button>
        {error && (
          <p role="alert" className="px-3 type-small text-crimson">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!wishlist.ready}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
      title={error ?? (saved ? "Saved to wishlist" : "Add to wishlist")}
      className={`flex size-8 items-center justify-center rounded-xl bg-blush-50/90 text-ink shadow-sm transition-[background-color,transform] hover:bg-blush-50 active:scale-90 ${
        saved ? "text-oxblood" : ""
      } ${className}`}
    >
      <Heart filled={saved} className="size-[18px]" />
    </button>
  );
}
