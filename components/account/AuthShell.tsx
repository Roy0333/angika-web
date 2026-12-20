import Image from "next/image";
import type { ReactNode } from "react";
import { AlponaBackground } from "@/components/shared/AlponaBackground";

type AuthShellProps = {
  headingId: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

/**
 * Two-panel frame for the login and sign-up pages: a maroon brand panel (alpona, photo, reasons to join) and a
 * white card holding the form. On phones the brand panel is hidden and the card fills the width.
 */
export function AuthShell({ headingId, eyebrow, title, description, children }: AuthShellProps) {
  return (
    <section aria-labelledby={headingId} className="relative isolate overflow-hidden bg-blush-50">
      <div aria-hidden className="absolute -top-32 -right-24 -z-10 size-96 rounded-full bg-coral/15 blur-[110px]" />
      <div aria-hidden className="absolute -bottom-40 -left-24 -z-10 size-96 rounded-full bg-gold/15 blur-[120px]" />

      <div className="container-page py-10 lg:py-16">
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-30px_rgb(67_21_31/0.35)] ring-1 ring-blush-200/70 lg:grid-cols-2">
          {/* Brand panel */}
          <div className="relative isolate hidden flex-col justify-between gap-10 overflow-hidden bg-maroon p-10 text-blush-50 lg:flex">
            <div
              aria-hidden
              className="absolute -top-24 -left-20 -z-10 size-80 rounded-full bg-coral/25 blur-[100px]"
            />
            <AlponaBackground className="absolute top-1/2 left-1/2 -z-10 size-[34rem] -translate-x-1/2 -translate-y-1/2 text-white/20" />

            <div className="flex items-center gap-3">
              <Image
                src="/images/brand/angika-logo.jpg"
                alt=""
                width={44}
                height={44}
                className="size-11 rounded-xl object-cover ring-2 ring-white/20"
              />
              <p className="font-display text-xl font-bold tracking-[0.2em]">ANGIKA</p>
            </div>

            <div className="relative mx-auto w-56">
              <div className="relative aspect-[3/4] rotate-[-4deg] overflow-hidden rounded-2xl shadow-2xl ring-4 ring-white/15">
                <Image
                  src="/images/shop/aparajita-neel-jamdani.jpg"
                  alt=""
                  fill
                  sizes="224px"
                  className="object-cover"
                />
              </div>
              <span className="absolute -right-6 -bottom-4 rotate-3 rounded-xl bg-sand-100 px-3 py-2 type-label text-maroon shadow-lg">
                ✦ Handwoven in Bengal
              </span>
            </div>

            <ul className="flex flex-col gap-3 type-small text-blush-100">
              <li className="flex items-center gap-3">
                <span aria-hidden className="text-gold">
                  ✦
                </span>
                Your wishlist on every device
              </li>
              <li className="flex items-center gap-3">
                <span aria-hidden className="text-gold">
                  ✦
                </span>
                First look at new Puja drops
              </li>
              <li className="flex items-center gap-3">
                <span aria-hidden className="text-gold">
                  ✦
                </span>
                No password: just a one-time code
              </li>
            </ul>
          </div>

          {/* Form card */}
          <div className="flex flex-col gap-8 p-6 sm:p-10">
            <div className="flex flex-col gap-2">
              <p className="type-eyebrow text-coral">{eyebrow}</p>
              <h1 id={headingId} className="type-h2 text-ink">
                {title}
              </h1>
              <p className="type-body text-cocoa-700">{description}</p>
            </div>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
