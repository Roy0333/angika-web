"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Main menu links, shared by the desktop nav and the mobile menu panel. */
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Exclusive", href: "/exclusive" },
  { label: "Contact", href: "/contact" },
];

/** True when `href` is the current page or a parent of it ("/" matches only the home page). */
export function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Desktop main menu (lg and up). Highlights the link for the current page.
 * usePathname() is URL data, so with cacheComponents the header renders this inside <Suspense> with
 * HeaderNavFallback (same links, nothing highlighted) as the fallback.
 */
export function HeaderNav() {
  return <HeaderNavLinks pathname={usePathname()} />;
}

/** Suspense fallback for HeaderNav: the same menu with no link highlighted. */
export function HeaderNavFallback() {
  return <HeaderNavLinks pathname="" />;
}

function HeaderNavLinks({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-2">
        {navLinks.map((link) => {
          const active = isActivePath(pathname, link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center rounded-sm px-4 py-2 font-semibold uppercase transition-colors ${
                  active
                    ? "bg-blush-300 text-base leading-6 tracking-[0.05em] text-ink drop-shadow-xs"
                    : "type-button text-cocoa-700 hover:bg-blush-100 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
