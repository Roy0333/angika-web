import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeaderNav, HeaderNavFallback } from "@/components/store/layout/HeaderNav";
import { MobileMenu } from "@/components/store/layout/MobileMenu";
import { ProfileMenu } from "@/components/store/layout/ProfileMenu";
import { AnnouncementBar } from "@/components/store/layout/AnnouncementBar";
import { CartLink, WishlistLink } from "@/components/store/layout/HeaderBadges";
import { CustomerSession } from "@/components/store/layout/CustomerSession";

/**
 * Store header from Figma "ANGIKA - Home" → Header (node 1:1501).
 * Desktop matches the 1280px frame. Below lg only the logo (left), the cart and the menu button (right) show; the
 * main links, wishlist, profile and logout are inside the mobile menu (MobileMenu).
 * The announcement comes from editable content; cart and wishlist counts come from the browser/account; the
 * session is read inside <Suspense> by CustomerSession and shared with the client components.
 */

export function StoreHeader() {
  return (
    <header className="sticky top-0 z-40 bg-blush-50/95 shadow-header backdrop-blur-md">
      <Suspense fallback={null}>
        <CustomerSession />
      </Suspense>

      <AnnouncementBar />

      {/* Main bar */}
      <div className="mx-auto flex h-18 max-w-page items-center justify-between gap-3 px-3 sm:h-20 sm:px-6 lg:px-12">
        <Link href="/" aria-label="Angika home" className="shrink-0">
          <Image
            src="/images/brand/angika-logo.jpg"
            alt="Angika"
            width={56}
            height={56}
            priority
            className="size-12 rounded-xl object-cover sm:size-14"
          />
        </Link>

        <Suspense fallback={<HeaderNavFallback />}>
          <HeaderNav />
        </Suspense>

        {/* Desktop only: below lg these live in the mobile menu. */}
        <div className="hidden items-center gap-2 lg:flex">
          <WishlistLink className="relative rounded-xl p-2 transition-colors hover:bg-blush-100" />
          <CartLink className="relative rounded-xl p-2 transition-colors hover:bg-blush-100" />
          <span aria-hidden className="mx-1 h-5 w-px bg-cocoa-200" />
          <ProfileMenu />
        </div>

        {/* Mobile and tablet: cart, then the menu button, on the right. The menu reads the URL (active link), so it
            waits in Suspense; the fallback keeps the button space. */}
        <div className="flex items-center gap-2 lg:hidden">
          <CartLink className="relative flex size-11 items-center justify-center rounded-xl transition-colors hover:bg-blush-100" />
          <Suspense fallback={<span aria-hidden className="size-11 rounded-xl bg-maroon" />}>
            <MobileMenu />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
