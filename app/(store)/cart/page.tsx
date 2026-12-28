import type { Metadata } from "next";
import { getWhatsAppNumber } from "@/lib/db/settings";
import { AccountHeader } from "@/components/account/AccountHeader";
import { CartView } from "@/components/store/cart/CartView";

export const metadata: Metadata = {
  title: "Cart",
  robots: { index: false, follow: false },
};

/**
 * Cart page ("/cart", no login; SOP §8.6 and §12.2). The whole cart goes to WhatsApp in one message.
 * The cart lives in the browser (hooks/useCart.ts); CartView re-reads names, SKUs, prices and images from the
 * database before building the message.
 */
export default async function CartPage() {
  const whatsappNumber = await getWhatsAppNumber();

  return (
    <section aria-labelledby="cart-heading" className="bg-blush-50">
      <AccountHeader
        headingId="cart-heading"
        crumb="Cart"
        title="Your Cart"
        description="Review your picks, then send the whole cart to us on WhatsApp. We'll confirm stock, delivery and payment there."
      />
      <CartView whatsappNumber={whatsappNumber} />
    </section>
  );
}
