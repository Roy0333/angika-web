import Image from "next/image";
import { formatAddress, mapQuery } from "@/lib/db/settings";
import type { SiteSettingsData } from "@/types/api";

/**
 * "Find Us in Malda" map section from Figma "ANGIKA - Contact Us" → Section 3 (node 615:3900).
 * Address, map location and hours come from the admin's site settings (SOP §6.1); the map is a Google Maps
 * embed (no API key) of the settings' map query, or the address when none is set.
 */

const chip =
  "flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 shadow-xs ring-1 ring-blush-200 transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-md";

export function ContactMap({ settings }: { settings: SiteSettingsData }) {
  const query = mapQuery(settings);
  const address = formatAddress(settings);
  const cityRegion = [settings.city, settings.region].filter(Boolean).join(", ");

  return (
    <section aria-labelledby="map-heading" className="relative bg-blush-100 py-16 lg:py-20">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-sand-200 to-transparent"
      />
      <div className="container-page flex flex-col gap-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-lg flex-col gap-1">
            <p className="type-eyebrow text-khaki-700">Location &amp; landmarks</p>
            <h2
              id="map-heading"
              className="pt-1 font-display text-stat leading-9 font-semibold text-ink sm:text-[32px] sm:leading-10"
            >
              {settings.city ? `Find Us in ${settings.city}` : "Find Us"}
            </h2>
            <p className="type-body leading-5.5 text-pretty text-cocoa-700">
              Our studio is at {address}. Drop in during studio hours.
            </p>
          </div>

          <ul aria-label="Studio location" className="flex max-w-xl flex-wrap gap-2 type-price text-ink lg:justify-end">
            {settings.address && (
              <li className={chip}>
                <Image src="/icons/contact/compass.svg" alt="" width={16} height={16} />
                {settings.address}
              </li>
            )}
            {cityRegion && (
              <li className={chip}>
                <Image src="/icons/contact/landmark.svg" alt="" width={16} height={16} />
                {cityRegion}
              </li>
            )}
            {settings.postalCode && (
              <li className={chip}>
                <Image src="/icons/contact/location.svg" alt="" width={16} height={16} />
                PIN {settings.postalCode}
              </li>
            )}
          </ul>
        </div>

        {/* Map frame with decorative corners */}
        <div className="relative rounded-2xl bg-white p-3 shadow-[0_16px_40px_0_rgb(67_21_31/0.08)] ring-1 ring-blush-200/70">
          <div className="relative flex h-120 items-end overflow-hidden rounded-xl bg-blush-200 p-4 sm:h-115 sm:p-6">
            {/* Google Maps embed (no API key needed for this search-style embed). */}
            <iframe
              title={`Google Map: ${address}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 size-full border-0 saturate-[0.85] sepia-[0.08]"
            />
            {/* Soft warm vignette so the card reads well over the map */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/15 via-transparent to-transparent"
            />

            {/* Floating studio card */}
            <div className="relative flex w-full max-w-sm flex-col gap-4 rounded-xl border border-white/70 bg-blush-50/95 p-5 shadow-[0_20px_40px_-12px_rgb(39_2_11/0.35)] backdrop-blur-md">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col items-start gap-1.5 pt-1">
                  <span className="rounded-full bg-maroon px-2.5 py-0.5 text-[10px] leading-[15px] font-bold tracking-[0.08em] text-blush-50 uppercase">
                    Active flagship
                  </span>
                  <h3 className="font-display text-[22px] leading-[27.5px] font-bold text-ink">
                    {settings.businessName.toUpperCase()} Studio
                  </h3>
                  <p className="type-small text-cocoa-700">{address}</p>
                </div>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sand-100 ring-4 ring-white">
                  <Image src="/icons/contact/storefront-sm.svg" alt="" width={20} height={20} />
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-dashed border-blush-300 pt-3 text-meta leading-[18px]">
                <p className="flex items-center gap-2 font-semibold text-crimson">
                  <span aria-hidden className="relative flex size-2">
                    <span className="absolute inline-flex size-full rounded-full bg-coral opacity-70 motion-safe:animate-ping" />
                    <span className="relative inline-flex size-2 rounded-full bg-coral" />
                  </span>
                  {settings.openingHours || "Open daily"}
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 font-bold text-white transition-colors hover:bg-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusty-rose"
                >
                  Navigate
                  <Image
                    src="/icons/contact/external.svg"
                    alt=""
                    width={12}
                    height={12}
                    className="brightness-0 invert transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>

          <span
            aria-hidden
            className="pointer-events-none absolute top-5 left-5 size-8 rounded-tl-md border-t-2 border-l-2 border-gold/50"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute top-5 right-5 size-8 rounded-tr-md border-t-2 border-r-2 border-gold/50"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-5 left-5 size-8 rounded-bl-md border-b-2 border-l-2 border-gold/50"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute right-5 bottom-5 size-8 rounded-br-md border-r-2 border-b-2 border-gold/50"
          />
        </div>
      </div>
    </section>
  );
}
