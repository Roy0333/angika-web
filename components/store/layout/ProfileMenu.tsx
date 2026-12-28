"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { logout } from "@/lib/actions/auth";
import { customerDisplayName, customerInitials, useCustomerState } from "@/hooks/useCustomer";
import type { SessionCustomer } from "@/types/customer";

/** Round avatar with the customer's initials. */
export function CustomerAvatar({ customer, className }: { customer: SessionCustomer; className: string }) {
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full bg-maroon font-display font-semibold text-sand-100 shadow-avatar ${className}`}
    >
      {customerInitials(customer)}
    </span>
  );
}

/**
 * Header profile button: clicking the avatar opens a small dropdown with "Profile" and "Logout".
 * Closes on outside click, Escape (focus returns to the avatar) or choosing an item.
 * Guests see a "Log in" link instead; until the session has loaded a neutral placeholder keeps the space.
 * Logout runs the Auth.js sign-out Server Action.
 */
export function ProfileMenu() {
  const state = useCustomerState();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (state.status === "unknown") {
    return <span aria-hidden className="size-9 rounded-full bg-blush-100" />;
  }
  if (state.status === "guest") {
    return (
      <Link href="/login" className="btn-solid rounded-lg px-4 py-2">
        Log in
      </Link>
    );
  }
  const { customer } = state;

  const item =
    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-small leading-4 font-semibold text-ink transition-colors hover:bg-blush-100 focus-visible:bg-blush-100 focus-visible:outline-none";

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label="Account menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className={`flex items-center gap-1 rounded-full p-0.5 transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusty-rose ${
          open ? "ring-2 ring-dusty-rose/60" : "hover:ring-2 hover:ring-blush-300"
        }`}
      >
        <CustomerAvatar customer={customer} className="size-8 text-small" />
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`hidden size-4 text-cocoa-500 transition-transform sm:block ${open ? "rotate-180" : ""}`}
        >
          <path d="M5.2 7.7a.75.75 0 0 1 1.06.04L10 11.6l3.74-3.86a.75.75 0 1 1 1.08 1.04l-4.28 4.42a.75.75 0 0 1-1.08 0L5.16 8.78a.75.75 0 0 1 .04-1.07Z" />
        </svg>
      </button>

      <div
        id={menuId}
        hidden={!open}
        className="absolute top-full right-0 z-50 mt-3 w-60 origin-top-right rounded-xl bg-white p-2 shadow-[0_20px_40px_-12px_rgb(39_2_11/0.25)] ring-1 ring-blush-200"
      >
        <div className="flex items-center gap-3 border-b border-dashed border-blush-300 px-3 pt-2 pb-3">
          <CustomerAvatar customer={customer} className="size-10 text-base" />
          <div className="min-w-0">
            <p className="truncate type-price text-ink">{customerDisplayName(customer)}</p>
            {customer.name && (
              <p className="truncate type-small text-cocoa-500">{customer.email ?? customer.phone}</p>
            )}
          </div>
        </div>

        <ul className="flex flex-col gap-0.5 pt-2">
          <li>
            <Link href="/account" onClick={() => setOpen(false)} className={item}>
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="size-4.5"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" strokeLinecap="round" />
              </svg>
              Profile
            </Link>
          </li>
          <li>
            <form action={logout}>
            <button type="submit" className={`${item} text-crimson hover:bg-blush-200`}>
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4.5"
              >
                <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" />
                <path d="M10 17l-5-5 5-5" />
                <path d="M5 12h11" />
              </svg>
              Logout
            </button>
            </form>
          </li>
        </ul>
      </div>
    </div>
  );
}
