import { getCurrentCustomer } from "@/lib/auth/guards";
import { getWishlistProductIds } from "@/lib/db/wishlist";
import { CustomerSync } from "@/components/store/layout/CustomerSync";

/**
 * Reads the session once per request and hands it to the browser (hooks/useCustomer.ts), so the header, hearts
 * and menus know who is signed in. Reads the cookie, so the header renders it inside <Suspense>.
 * Server Actions that call refresh() re-render it, which keeps the wishlist IDs in sync.
 */
export async function CustomerSession() {
  const customer = await getCurrentCustomer();
  const wishlistIds = customer ? await getWishlistProductIds(customer.id) : [];
  return <CustomerSync customer={customer} wishlistIds={wishlistIds} />;
}
