"use client";

import { useEffect } from "react";
import { AlponaBackground } from "@/components/shared/AlponaBackground";

/** Must match the end of the splash-out animation in app/globals.css (3.6s delay + 0.6s). */
const SPLASH_TOTAL_MS = 4200;

/**
 * Full-screen (100dvh) opening animation: an alpona draws itself while kurti, saree and gach kouto icons
 * appear one by one, then the Angika name, then it fades away. Always in the HTML but hidden by CSS unless the
 * head script (splashScript in lib/splash.ts) has set data-splash="show". The fade-out is pure CSS, so it ends even if this component's
 * JavaScript is slow; the effect below only cleans up afterwards (unlocks scrolling, removes it from view).
 */
export function SplashScreen() {
  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.splash !== "show") return;
    const timer = window.setTimeout(() => {
      delete html.dataset.splash;
    }, SPLASH_TOTAL_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      role="status"
      aria-label="Loading Angika"
      className="splash fixed inset-0 z-[100] h-dvh flex-col items-center justify-center overflow-hidden bg-maroon text-blush-50"
    >
      {/* Warm glows */}
      <div aria-hidden className="absolute -top-32 -left-24 size-[28rem] rounded-full bg-coral/25 blur-[110px]" />
      <div aria-hidden className="absolute -right-24 -bottom-40 size-[30rem] rounded-full bg-gold/20 blur-[120px]" />

      {/* Alpona drawing itself, four times faster than on the banners */}
      <AlponaBackground
        tempo={0.25}
        className="alpona-fast absolute top-1/2 left-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 text-white/30 sm:size-[44rem]"
      />

      <div className="relative flex flex-col items-center gap-8 px-6 text-center">
        {/* Kurti, saree, gach kouto: one by one */}
        <ul className="flex items-end gap-4 sm:gap-6">
          <li className="splash-item flex flex-col items-center gap-2" style={{ animationDelay: "0.5s" }}>
            <span className="flex size-16 items-center justify-center rounded-2xl bg-sand-100 text-maroon shadow-[0_16px_32px_-12px_rgb(0_0_0/0.6)] ring-4 ring-white/10 sm:size-20">
              {/* Kurti */}
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
                className="size-9 sm:size-11"
              >
                <path d="M9 3h6l1.2 2.2L20 7.5l-1.6 3.8-2.4-1.1L17 21H7l1-10.8-2.4 1.1L4 7.5l3.8-2.3L9 3Z" />
                <path d="M9 3c.4 1.7 1.4 2.6 3 2.6S14.6 4.7 15 3" />
                <path d="M12 5.6v4.2" strokeLinecap="round" />
                <path d="M7.6 17.5h8.8" strokeDasharray="1 1.6" strokeLinecap="round" />
              </svg>
            </span>
            <span className="type-label text-sand-100">Kurti</span>
          </li>
          <li className="splash-item flex flex-col items-center gap-2" style={{ animationDelay: "1.1s" }}>
            <span className="flex size-20 items-center justify-center rounded-2xl bg-sand-100 text-maroon shadow-[0_16px_32px_-12px_rgb(0_0_0/0.6)] ring-4 ring-white/10 sm:size-24">
              {/* Saree: folded with a woven border and the pallu draped over */}
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
                className="size-11 sm:size-14"
              >
                <rect x="3.5" y="9" width="17" height="10" rx="1" />
                <path d="M3.5 16.5h17" />
                <path d="M3.5 17.8h17" strokeDasharray="1 1.4" />
                <path d="M3.5 9c2.5-4.2 6.5-5.6 11-4.2 2.4.8 4.4 2.2 6 4.2" />
                <path d="M14.5 4.8 13 9" />
                <path d="M8 12.5h0M12 13h0M16 12.5h0" strokeLinecap="round" strokeWidth="2.2" />
              </svg>
            </span>
            <span className="type-label text-sand-100">Saree</span>
          </li>
          <li className="splash-item flex flex-col items-center gap-2" style={{ animationDelay: "1.7s" }}>
            <span className="flex size-16 items-center justify-center rounded-2xl bg-sand-100 text-maroon shadow-[0_16px_32px_-12px_rgb(0_0_0/0.6)] ring-4 ring-white/10 sm:size-20">
              {/* Gach kouto: the tree-shaped sindoor box */}
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
                className="size-9 sm:size-11"
              >
                <circle cx="12" cy="3.2" r="1.2" />
                <path d="M12 4.4v1" />
                <path d="M7 10.5c0-2.9 2.2-5.1 5-5.1s5 2.2 5 5.1H7Z" />
                <path d="M5.8 10.5h12.4v1.8H5.8z" />
                <path d="M7.2 12.3h9.6l-1.1 5.5H8.3l-1.1-5.5Z" />
                <path d="M6 17.8h12V20H6z" />
                <path d="M10 15h4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="type-label text-sand-100">Gach Kouto</span>
          </li>
        </ul>

        {/* Brand */}
        <div className="splash-item flex flex-col items-center gap-1" style={{ animationDelay: "2.3s" }}>
          <p className="font-display text-[2.5rem] leading-none font-bold tracking-[0.2em] text-blush-50 sm:text-[3.25rem]">
            ANGIKA
          </p>
          <p className="type-eyebrow text-sand-200">Handloom • Heritage • Malda</p>
        </div>
      </div>

      {/* Progress line */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
        <div className="splash-bar h-full bg-linear-to-r from-gold via-sand-100 to-gold" />
      </div>
    </div>
  );
}
