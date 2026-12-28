"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { isActivePath, navLinks } from "@/components/store/layout/HeaderNav";
import { CountPill } from "@/components/store/layout/HeaderBadges";
import { logout } from "@/lib/actions/auth";
import { useCustomerState } from "@/hooks/useCustomer";

/**
 * Mobile and tablet menu (below lg): a menu button that opens a panel under the header with the main links
 * and account shortcuts. Closes on Escape, a tap on the dimmed page or choosing a link; the page behind does
 * not scroll while it is open.
 */
export function MobileMenu() {
  const pathname = usePathname();
  const customerState = useCustomerState();
  const signedIn = customerState.status === "customer";
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  const shortcut =
    "flex items-center justify-between rounded-lg px-4 py-3 text-small leading-4 font-semibold text-ink transition-colors hover:bg-blush-100";

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex size-11 items-center justify-center rounded-xl bg-maroon text-white shadow-[0_8px_18px_-8px_rgb(67_21_31/0.7)] transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusty-rose"
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="size-6"
        >
          {open ? (
            <path d="M6 6l12 12M18 6 6 18" />
          ) : (
            <>
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h10" />
            </>
          )}
        </svg>
      </button>

      {open && (
        <>
          {/* Dimmed page behind the panel; tapping it closes the menu. */}
          <div
            aria-hidden
            onClick={close}
            className="absolute top-full right-0 left-0 h-dvh bg-ink/40 backdrop-blur-[2px]"
          />

          <div
            id={panelId}
            className="absolute top-full right-0 left-0 max-h-[calc(100dvh-8rem)] overflow-y-auto border-t border-blush-200 bg-blush-50 px-4 pt-4 pb-6 shadow-[0_24px_40px_-16px_rgb(39_2_11/0.35)] sm:px-6"
          >
            <nav aria-label="Main">
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const active = isActivePath(pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-title font-semibold transition-colors ${
                          active ? "bg-blush-300 text-ink" : "text-cocoa-700 hover:bg-blush-100 hover:text-ink"
                        }`}
                      >
                        {link.label}
                        <span aria-hidden className={active ? "text-maroon" : "text-cocoa-200"}>
                          →
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-4 grid gap-1 border-t border-dashed border-blush-300 pt-4">
              {signedIn ? (
                <Link href="/account" onClick={close} className={shortcut}>
                  My profile
                </Link>
              ) : (
                <Link href="/login" onClick={close} className={shortcut}>
                  Log in / Sign up
                </Link>
              )}
              <Link href="/wishlist" onClick={close} className={shortcut}>
                Wishlist
                <CountPill kind="wishlist" />
              </Link>
              <Link href="/cart" onClick={close} className={shortcut}>
                Cart
                <CountPill kind="cart" />
              </Link>
              {signedIn && (
                <form action={logout} className="grid">
                  <button type="submit" className={`${shortcut} text-crimson`}>
                    Logout
                  </button>
                </form>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
