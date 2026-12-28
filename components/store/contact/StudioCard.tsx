import Image from "next/image";
import { formatAddress, mapQuery } from "@/lib/db/settings";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { SiteSettingsData } from "@/types/api";

/**
 * Malda flagship studio card and guarantee note from Figma "ANGIKA - Contact Us" → Section 2 →
 * Right Column (node 615:3823). Address, phone, WhatsApp, email and hours come from the admin's site settings
 * (SOP §6.1); rows without a value are hidden.
 */

/* Round blush badge that holds each info-row icon. */
const iconBadge =
  "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-blush-200 ring-4 ring-white transition-colors duration-200 group-hover:bg-blush-300";

export function StudioCard({ settings }: { settings: SiteSettingsData }) {
  const whatsappUrl = settings.whatsappNumber ? buildWhatsAppUrl(settings.whatsappNumber, "Hello Angika!") : null;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery(settings))}`;
  const phoneHref = settings.contactPhone?.replace(/[^\d+]/g, "");
  const whatsappDisplay = settings.whatsappNumber?.replace(/^(\d{2})(\d{5})(\d{5})$/, "+$1 $2 $3");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-5 rounded-xl bg-linear-120 from-white to-blush-100 p-6 shadow-[0_12px_32px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <p className="rounded-full bg-sand-100 px-3 py-1 type-label text-maroon">Heritage experiential flagship</p>
          <Image src="/icons/contact/storefront.svg" alt="" width={22} height={22} />
        </div>

        <h2 className="font-display text-stat leading-9 font-semibold text-balance text-ink">
          {settings.city ? `${settings.city} Flagship Studio` : "Our Studio"}
        </h2>

        <div className="group relative aspect-video overflow-hidden rounded-lg shadow-[0_8px_24px_-10px_rgb(39_2_11/0.45)]">
          <Image
            src="/images/contact/flagship-studio.jpg"
            alt="Inside the Angika flagship studio, with sarees on display and armchairs"
            fill
            sizes="(min-width: 1024px) 401px, 100vw"
            className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
          />
          <div className="absolute inset-0 flex items-end bg-linear-to-t from-ink/70 via-ink/0 via-55% to-ink/0 p-4">
            <p className="rounded-full bg-ink/40 px-3 py-1 type-label font-semibold text-blush-50 backdrop-blur-sm">
              Cha &amp; adda counter ready ☕
            </p>
          </div>
        </div>

        <ul className="flex flex-col gap-4 pt-2 type-small">
          <li className="group flex items-start gap-3.5">
            <span className={iconBadge}>
              <Image src="/icons/contact/location.svg" alt="" width={18} height={18} />
            </span>
            <p className="flex flex-col gap-0.5">
              <strong className="font-semibold text-ink">Physical Address</strong>
              <span className="leading-[21px] text-cocoa-700">
                {settings.businessName} Flagship, {formatAddress(settings)}
              </span>
            </p>
          </li>
          {settings.contactPhone && (
            <li className="group flex items-start gap-3.5">
              <span className={iconBadge}>
                <Image src="/icons/contact/phone.svg" alt="" width={18} height={18} />
              </span>
              <p className="flex flex-col gap-0.5">
                <strong className="font-semibold text-ink">Phone Enquiries</strong>
                <span className="text-cocoa-700">
                  <a
                    href={`tel:${phoneHref}`}
                    className="underline-offset-2 transition-colors hover:text-maroon hover:underline"
                  >
                    {settings.contactPhone}
                  </a>
                </span>
              </p>
            </li>
          )}
          {whatsappDisplay && (
            <li className="group flex items-start gap-3.5">
              <span className={iconBadge}>
                <Image src="/icons/contact/chat.svg" alt="" width={18} height={18} />
              </span>
              <p className="flex flex-col gap-0.5">
                <strong className="font-semibold text-ink">WhatsApp Concierge</strong>
                <span className="text-cocoa-700">{whatsappDisplay}</span>
              </p>
            </li>
          )}
          {settings.contactEmail && (
            <li className="group flex items-start gap-3.5">
              <span className={iconBadge}>
                <Image src="/icons/contact/mail.svg" alt="" width={18} height={18} />
              </span>
              <p className="flex flex-col gap-0.5">
                <strong className="font-semibold text-ink">Email Dispatch</strong>
                <span className="text-cocoa-700">
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="underline-offset-2 transition-colors hover:text-maroon hover:underline"
                  >
                    {settings.contactEmail}
                  </a>
                </span>
              </p>
            </li>
          )}
          {settings.openingHours && (
            <li className="group flex items-start gap-3.5">
              <span className={iconBadge}>
                <Image src="/icons/contact/clock.svg" alt="" width={18} height={18} />
              </span>
              <p className="flex flex-col gap-0.5">
                <strong className="font-semibold text-ink">Studio Hours</strong>
                <span className="text-cocoa-700">{settings.openingHours}</span>
              </p>
            </li>
          )}
        </ul>

        {/* Quick actions */}
        <div className="grid gap-3 border-t border-dashed border-blush-300 pt-6 sm:grid-cols-2">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-md bg-sand-100 px-4 py-3 text-small leading-4 font-semibold text-ink shadow-xs transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-sand-200/70 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusty-rose"
            >
              <Image src="/icons/contact/chat-dark.svg" alt="" width={18} height={18} />
              Chat on WhatsApp
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-md bg-blush-300 px-4 py-3 text-small leading-4 font-semibold text-ink shadow-xs transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-blush-400 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusty-rose"
          >
            <Image src="/icons/contact/directions.svg" alt="" width={18} height={18} />
            Get Directions
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>

      {/* Guarantee note */}
      <div className="flex items-center gap-4 rounded-xl border border-dashed border-sand-200 bg-sand-100/40 p-5">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white shadow-xs">
          <Image src="/icons/contact/verified.svg" alt="" width={26} height={26} />
        </span>
        <p className="type-small text-cocoa-700">
          <strong className="block font-semibold text-ink">Artisan Direct Exchange</strong>
          Every visit includes personalized fabric draping assistance and authentic loom certificates.
        </p>
      </div>
    </div>
  );
}
