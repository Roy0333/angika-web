import Image from "next/image";
import Link from "next/link";

/**
 * Store footer from Figma "ANGIKA - Home" → Footer (node 615:3578).
 * Static UI (SOP §15.1): all text and links are hard-coded. Links to pages that do not exist yet
 * (help pages, social profiles) use "#" until those pages and accounts are known.
 */
export function StoreFooter() {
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
              ANGIKA
            </span>
          </Link>
          <p className="type-kicker text-sand-200">Where Style Meets Art</p>
          <p className="max-w-sm type-small leading-[21px] text-blush-300/80">
            Bridging Bengal&apos;s timeless handloom legacy with Gen Z silhouettes. Crafting artful, expressive weaves
            that transition effortlessly from campus halls to grand Puja evenings.
          </p>
          <ul className="flex items-center gap-3 pt-2">
            <li>
              <a
                href="#"
                aria-label="Angika on Instagram"
                className="flex size-9 items-center justify-center rounded-xl bg-oxblood/80 shadow-xs transition-colors hover:bg-oxblood"
              >
                <Image src="/icons/footer/instagram.svg" alt="" width={18} height={18} />
              </a>
            </li>
            <li>
              <a
                href="#"
                aria-label="Chat with Angika on WhatsApp"
                className="flex size-9 items-center justify-center rounded-xl bg-oxblood/80 shadow-xs transition-colors hover:bg-oxblood"
              >
                <Image src="/icons/footer/whatsapp.svg" alt="" width={18} height={18} />
              </a>
            </li>
            <li>
              <a
                href="#"
                aria-label="Angika on Pinterest"
                className="flex size-9 items-center justify-center rounded-xl bg-oxblood/80 shadow-xs transition-colors hover:bg-oxblood"
              >
                <Image src="/icons/footer/pinterest.svg" alt="" width={18} height={18} />
              </a>
            </li>
            <li>
              <a
                href="#"
                aria-label="Angika on Facebook"
                className="flex size-9 items-center justify-center rounded-xl bg-oxblood/80 shadow-xs transition-colors hover:bg-oxblood"
              >
                <Image src="/icons/footer/facebook.svg" alt="" width={18} height={18} />
              </a>
            </li>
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
            <li>
              <Link href="/categories/sarees" className="transition-colors hover:text-blush-50">
                Tant &amp; Tangail
              </Link>
            </li>
            <li>
              <Link href="/categories/sarees" className="transition-colors hover:text-blush-50">
                Dhakai Jamdani
              </Link>
            </li>
            <li>
              <Link href="/categories/sarees" className="transition-colors hover:text-blush-50">
                Kantha Stitch Silk
              </Link>
            </li>
            <li>
              <Link href="/categories/kurtis" className="transition-colors hover:text-blush-50">
                Modern Kurtis
              </Link>
            </li>
            <li>
              <Link href="/products" className="transition-colors hover:text-blush-50">
                Bor &amp; Bou Edits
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
              <a href="#" className="transition-colors hover:text-blush-50">
                Shipping &amp; Delivery
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-blush-50">
                Easy Returns &amp; Exchange
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-blush-50">
                Size &amp; Fit Guide
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-blush-50">
                Saree Draping 101
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-blush-50">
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
              <span>Arabinda Park Lane 1, Malda, West Bengal 732101, India</span>
            </p>
            <a href="mailto:care@angika.in" className="flex items-center gap-2 transition-colors hover:text-blush-50">
              <Image src="/icons/footer/mail.svg" alt="" width={18} height={18} className="shrink-0" />
              care@angika.in
            </a>
            <a href="tel:+916295351954" className="flex items-center gap-2 transition-colors hover:text-blush-50">
              <Image src="/icons/footer/phone.svg" alt="" width={18} height={18} className="shrink-0" />
              +91 62953 51954
            </a>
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
              <strong className="font-semibold text-blush-50">Pan-India delivery by Delhivery.</strong> We ship every
              order across India with our delivery partner Delhivery.
            </span>
          </p>
          <p className="type-small text-blush-300/80 sm:text-right">© 2025 ANGIKA. Handcrafted with love in Bengal.</p>
        </div>
      </div>
    </footer>
  );
}
