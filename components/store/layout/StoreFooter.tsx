import Image from "next/image";
import Link from "next/link";
import { getCategories } from "@/lib/db/categories";
import { formatAddress, getSiteSettings } from "@/lib/db/settings";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Store footer from Figma "ANGIKA - Home" → Footer (node 615:3578).
 * Business details, about text, social links and the delivery note come from the admin's site settings
 * (SOP §6.1); social icons show only when their link is set. The Shop column lists the categories.
 * Help pages that don't exist yet link to the FAQ on the contact page.
 */
const social =
  "flex size-9 items-center justify-center rounded-xl bg-oxblood/80 shadow-xs transition-colors hover:bg-oxblood";

export async function StoreFooter() {
  const [settings, categories] = await Promise.all([getSiteSettings(), getCategories()]);
  const whatsappUrl = settings.whatsappNumber ? buildWhatsAppUrl(settings.whatsappNumber, "Hello Angika!") : null;
  const phoneHref = settings.contactPhone?.replace(/[^\d+]/g, "");
  return (
    <footer className="relative mt-auto bg-maroon pt-14 pb-8">
      {/* Thin sand-white-sand strip along the top edge */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-2 bg-linear-to-r from-sand-100 via-white to-sand-100 opacity-30"
      />

      <div className="container-page grid gap-8 pb-12 sm:grid-cols-2 lg:grid-cols-5">
        {/* Brand, tagline, about and social links */}
        <div className="flex flex-col items-start gap-4 sm:col-span-2 lg:pr-6">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/images/brand/angika-logo.jpg" alt="" width={48} height={48} className="rounded-xl" />
            <span className="font-display text-stat leading-9 font-semibold tracking-[0.05em] text-blush-50">
              {settings.businessName.toUpperCase()}
            </span>
          </Link>
          <p className="type-kicker text-sand-200">{settings.tagline || "Where Style Meets Art"}</p>
          <p className="max-w-sm type-small leading-[21px] text-blush-300/80">
            {settings.aboutText ||
              "Bridging Bengal's timeless handloom legacy with Gen Z silhouettes. Crafting artful, expressive weaves that transition effortlessly from campus halls to grand Puja evenings."}
          </p>
          <ul className="flex items-center gap-3 pt-2">
            {settings.instagramUrl && (
              <li>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Angika on Instagram"
                  className={social}
                >
                  <Image src="/icons/footer/instagram.svg" alt="" width={18} height={18} />
                </a>
              </li>
            )}
            {whatsappUrl && (
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Angika on WhatsApp"
                  className={social}
                >
                  <Image src="/icons/footer/whatsapp.svg" alt="" width={18} height={18} />
                </a>
              </li>
            )}
            {settings.facebookUrl && (
              <li>
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Angika on Facebook"
                  className={social}
                >
                  <Image src="/icons/footer/facebook.svg" alt="" width={18} height={18} />
                </a>
              </li>
            )}
            {settings.youtubeUrl && (
              <li>
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Angika on YouTube"
                  className={social}
                >
                  <svg aria-hidden viewBox="0 0 24 24" className="size-[18px] text-sand-100" fill="currentColor">
                    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
                  </svg>
                </a>
              </li>
            )}
          </ul>
        </div>

        {/* Shop */}
        <nav aria-labelledby="footer-shop" className="flex flex-col gap-4">
          <h3
            id="footer-shop"
            className="font-display text-[22px] leading-[30px] font-medium tracking-[0.025em] text-blush-50"
          >
            Shop
          </h3>
          <ul className="flex flex-col gap-2.5 type-small text-blush-300/80">
            {categories.slice(0, 6).map((category) => (
              <li key={category.id}>
                <Link href={`/categories/${category.slug}`} className="transition-colors hover:text-blush-50">
                  {category.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products" className="transition-colors hover:text-blush-50">
                Shop all
              </Link>
            </li>
            <li>
              <Link href="/exclusive" className="transition-colors hover:text-blush-50">
                Wedding exclusives
              </Link>
            </li>
          </ul>
        </nav>

        {/* Help & care */}
        <nav aria-labelledby="footer-help" className="flex flex-col gap-4">
          <h3
            id="footer-help"
            className="font-display text-[22px] leading-[30px] font-medium tracking-[0.025em] text-blush-50"
          >
            Help &amp; Care
          </h3>
          <ul className="flex flex-col gap-2.5 type-small text-blush-300/80">
            <li>
              <a href="/contact#faq-heading" className="transition-colors hover:text-blush-50">
                Shipping &amp; Delivery
              </a>
            </li>
            <li>
              <a href="/contact#faq-heading" className="transition-colors hover:text-blush-50">
                Easy Returns &amp; Exchange
              </a>
            </li>
            <li>
              <a href="/contact#faq-heading" className="transition-colors hover:text-blush-50">
                Size &amp; Fit Guide
              </a>
            </li>
            <li>
              <a href="/contact#faq-heading" className="transition-colors hover:text-blush-50">
                Saree Draping 101
              </a>
            </li>
            <li>
              <a href="/contact#faq-heading" className="transition-colors hover:text-blush-50">
                Textile Wash Care
              </a>
            </li>
          </ul>
        </nav>

        {/* Connect */}
        <div className="flex flex-col gap-4">
          <h3 className="font-display text-[22px] leading-[30px] font-medium tracking-[0.025em] text-blush-50">
            Connect
          </h3>
          <address className="flex flex-col gap-2.5 type-small text-blush-300/80 not-italic">
            <p className="flex items-start gap-2">
              <Image src="/icons/footer/location.svg" alt="" width={18} height={20} className="shrink-0" />
              <span>{formatAddress(settings)}</span>
            </p>
            {settings.contactEmail && (
              <a
                href={`mailto:${settings.contactEmail}`}
                className="flex items-center gap-2 transition-colors hover:text-blush-50"
              >
                <Image src="/icons/footer/mail.svg" alt="" width={18} height={18} className="shrink-0" />
                {settings.contactEmail}
              </a>
            )}
            {settings.contactPhone && (
              <a href={`tel:${phoneHref}`} className="flex items-center gap-2 transition-colors hover:text-blush-50">
                <Image src="/icons/footer/phone.svg" alt="" width={18} height={18} className="shrink-0" />
                {settings.contactPhone}
              </a>
            )}
          </address>
          <p className="self-start rounded-xl bg-sand-100 px-2.5 py-1 text-label font-semibold tracking-[0.05em] text-ink uppercase">
            Malda studio open
          </p>
        </div>
      </div>

      {/* Delivery partner and copyright */}
      <div className="border-t border-dashed border-cocoa-200/30 pt-8">
        <div className="container-page flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2.5 type-small text-blush-300/90">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-blush-50/10">
              <Image src="/icons/home/truck.svg" alt="" width={18} height={18} className="brightness-0 invert" />
            </span>
            <span>
              <strong className="font-semibold text-blush-50">{settings.deliveryNote || "Pan-India delivery."}</strong>{" "}
              We ship every order across India.
            </span>
          </p>
          <p className="type-small text-blush-300/80 sm:text-right">
            © 2025 {settings.businessName.toUpperCase()}. Handcrafted with love in Bengal.
          </p>
        </div>
      </div>
    </footer>
  );
}
