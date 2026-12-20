import { StoreHeader } from "@/components/store/layout/StoreHeader";
import { StoreFooter } from "@/components/store/layout/StoreFooter";

/**
 * Layout for the login and sign-up pages: same header and footer as the store. proxy.ts sends visitors who are
 * already signed in to /account. "(auth)" is a route group, so it adds nothing to the URL.
 */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <StoreHeader />
      <main className="flex-1">{children}</main>
      <StoreFooter />
    </>
  );
}
