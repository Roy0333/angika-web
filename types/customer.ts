import type { ProductCardData } from "@/types/product";

/** The signed-in website customer, as read from the Auth.js session. */
export type SessionCustomer = {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
};

/** One wishlist row. `orderable` is false when the product is hidden, archived or unavailable. */
export type WishlistEntry = {
  addedAt: Date;
  product: ProductCardData & { sku: string };
  isPublished: boolean;
  orderable: boolean;
  whatsappUrl: string | null;
};

/** Result returned by customer Server Actions, so forms can show field errors. */
export type ActionResult<T = undefined> =
  | { ok: true; data?: T; message?: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string[] | undefined> };
