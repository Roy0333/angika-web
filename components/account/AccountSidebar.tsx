"use client";

import Link from "next/link";
import { logout } from "@/lib/actions/auth";
import { customerDisplayName } from "@/hooks/useCustomer";
import { CustomerAvatar } from "@/components/store/layout/ProfileMenu";
import { CountPill } from "@/components/store/layout/HeaderBadges";
import type { SessionCustomer } from "@/types/customer";

type AccountSidebarProps = {
  /** Page to highlight. */
  active: "profile" | "wishlist";
  customer: SessionCustomer;
};

const link =
  "flex items-center justify-between gap-3 rounded-lg px-3.5 py-3 text-small leading-4 font-semibold transition-colors";

/**
 * Account side navigation: customer card plus links to Profile, Wishlist and Cart, and Logout.
 * Counts are live (account wishlist and browser cart); Logout runs the Auth.js sign-out Server Action.
 */
export function AccountSidebar({ active, customer }: AccountSidebarProps) {
  return (
    <aside
      aria-label="Account"
      className="flex flex-col gap-4 self-start rounded-xl bg-white p-4 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70 lg:sticky lg:top-32"
    >
      <div className="flex items-center gap-3 rounded-lg bg-blush-100 p-3">
        <CustomerAvatar customer={customer} className="size-12 text-lg ring-2 ring-white" />
        <div className="min-w-0">
          <p className="truncate type-title text-ink">{customerDisplayName(customer)}</p>
          <p className="truncate type-small text-cocoa-500">{customer.email ?? customer.phone}</p>
        </div>
      </div>

      <nav aria-label="Account pages">
        <ul className="flex flex-col gap-1">
          <li>
            <Link
              href="/account"
              aria-current={active === "profile" ? "page" : undefined}
              className={`${link} ${active === "profile" ? "bg-blush-300 text-ink" : "text-cocoa-700 hover:bg-blush-100 hover:text-ink"}`}
            >
              My profile
            </Link>
          </li>
          <li>
            <Link
              href="/wishlist"
              aria-current={active === "wishlist" ? "page" : undefined}
              className={`${link} ${active === "wishlist" ? "bg-blush-300 text-ink" : "text-cocoa-700 hover:bg-blush-100 hover:text-ink"}`}
            >
              Wishlist
              <CountPill kind="wishlist" />
            </Link>
          </li>
          <li>
            <Link href="/cart" className={`${link} text-cocoa-700 hover:bg-blush-100 hover:text-ink`}>
              Cart
              <CountPill kind="cart" />
            </Link>
          </li>
          <li className="mt-1 border-t border-dashed border-blush-300 pt-2">
            <form action={logout}>
              <button type="submit" className={`${link} w-full text-crimson hover:bg-blush-100`}>
                Logout
              </button>
            </form>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
