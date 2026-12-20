import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeaderNav, HeaderNavFallback } from "@/components/store/layout/HeaderNav";
import { MobileMenu } from "@/components/store/layout/MobileMenu";
import { ProfileMenu } from "@/components/store/layout/ProfileMenu";

/**
 * Store header from Figma "ANGIKA - Home" → Header (node 1:1501).
 * Static UI (SOP §15.1): text, links and counts are hard-coded until the frontend is made dynamic.
 * Desktop matches the 1280px frame. Below lg only the logo (left) and the menu button (right) show; the main
 * links, wishlist, cart, profile and logout are all inside the mobile menu (MobileMenu).
 * The menu, its active-page highlight and the profile dropdown are small client components.
 */

export function StoreHeader() {
  return (
    <header className="sticky top-0 z-40 bg-blush-50/95 shadow-header backdrop-blur-md">
      {/* Announcement bar */}
      <div className="flex items-center border-b border-sand-200/40 bg-sand-100 px-4 pt-1.5 pb-[7px]">
        <p className="hidden w-24 shrink-0 type-eyebrow text-khaki-600 sm:block">
          মালদা •<br />
          Bengal
        </p>
        <p className="min-w-0 flex-1 text-center text-small leading-4 font-medium tracking-[0.025em] text-maroon">
          Free shipping above ₹1499 · Puja collection is live ✦ | Use code{" "}
          <span className="font-bold tracking-[0.05em] underline decoration-dusty-rose decoration-wavy decoration-1 underline-offset-2">
            PUJO10
          </span>{" "}
          for 10% off
        </p>
        <p className="hidden w-24 shrink-0 items-center justify-end gap-1.5 text-label font-bold text-maroon sm:flex">
          <Image src="/icons/header/pan-india.svg" alt="" width={15} height={15} />
          PAN-INDIA
        </p>
      </div>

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
          <Link
            href="/wishlist"
            aria-label="Wishlist, 3 items"
            className="relative rounded-xl p-2 transition-colors hover:bg-blush-100"
          >
            <Image src="/icons/header/wishlist.svg" alt="" width={22} height={22} />
            <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-xl bg-oxblood px-[5px] text-[10px] leading-4 font-bold text-white">
              3
            </span>
          </Link>
          <Link
            href="/cart"
            aria-label="Cart, 3 items"
            className="relative rounded-xl p-2 transition-colors hover:bg-blush-100"
          >
            <Image src="/icons/header/cart.svg" alt="" width={22} height={22} />
            <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-xl bg-ink px-[5px] text-[10px] leading-4 font-bold text-white">
              3
            </span>
          </Link>
          <span aria-hidden className="mx-1 h-5 w-px bg-cocoa-200" />
          <ProfileMenu />
        </div>

        {/* Mobile and tablet: cart, then the menu button, on the right. The menu It reads the URL (active link), so it waits in Suspense;
            the fallback keeps the button space. */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/cart"
            aria-label="Cart, 3 items"
            className="relative flex size-11 items-center justify-center rounded-xl transition-colors hover:bg-blush-100"
          >
            <Image src="/icons/header/cart.svg" alt="" width={22} height={22} />
            <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-xl bg-ink px-[5px] text-[10px] leading-4 font-bold text-white">
              3
            </span>
          </Link>
          <Suspense fallback={<span aria-hidden className="size-11 rounded-xl bg-maroon" />}>
            <MobileMenu />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
