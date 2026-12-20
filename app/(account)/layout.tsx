import { StoreHeader } from "@/components/store/layout/StoreHeader";
import { StoreFooter } from "@/components/store/layout/StoreFooter";

/**
 * Layout for signed-in customer pages (/account): same header and footer as the store.
 * proxy.ts sends signed-out visitors to /login first; the pages call requireCustomer() once they are made
 * dynamic (SOP §7.1). "(account)" is a route group, so it adds nothing to the URL.
 */
export default function AccountLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <StoreHeader />
      <main className="flex-1 bg-blush-50">{children}</main>
      <StoreFooter />
    </>
  );
}
