import { StoreHeader } from "@/components/store/layout/StoreHeader";
import { StoreFooter } from "@/components/store/layout/StoreFooter";

/**
 * Store layout: wraps every public page in app/(store)/ (home, products, categories, about, contact)
 * with the header and footer. "(store)" is a route group, so it adds nothing to the URL.
 */
export default function StoreLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <StoreHeader />
      <main className="flex-1">{children}</main>
      <StoreFooter />
    </>
  );
}
