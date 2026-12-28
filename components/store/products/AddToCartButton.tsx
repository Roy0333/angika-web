"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useCart } from "@/hooks/useCart";

type AddToCartButtonProps = {
  productId: number;
  slug: string;
  /** False when the product is unavailable or out of stock: the button is disabled (SOP §8.6). */
  orderable: boolean;
  className: string;
  label?: string;
  soldOutLabel?: string;
  /** Optional icon before the label. */
  icon?: ReactNode;
};

/** Adds one piece to the browser cart (no login, SOP §8.6) and briefly confirms with "Added". */
export function AddToCartButton({
  productId,
  slug,
  orderable,
  className,
  label = "Add to cart",
  soldOutLabel = "Sold out",
  icon,
}: AddToCartButtonProps) {
  const cart = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1600);
    return () => window.clearTimeout(timer);
  }, [added]);

  const full = cart.isFull && !cart.has(productId);
  const disabled = !orderable || full;

  return (
    <button
      type="button"
      disabled={disabled}
      title={full ? "Your cart is full (20 pieces). Send it on WhatsApp or remove an item first." : undefined}
      onClick={() => {
        cart.add(productId, slug);
        setAdded(true);
      }}
      className={`${className} disabled:pointer-events-none disabled:opacity-50`}
    >
      {icon}
      <span aria-live="polite">{!orderable ? soldOutLabel : full ? "Cart full" : added ? "Added ✓" : label}</span>
    </button>
  );
}
