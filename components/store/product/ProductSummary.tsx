import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/utils";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

/**
 * Right column of the product page: breadcrumb, name, rating, price, stock, highlights, the two order buttons
 * (WhatsApp and Add to cart) and delivery notes.
 * Static UI (SOP §15.1): content is hard-coded (the SKU is a sample). Phase 7 fills it from
 * getPublishedProductBySlug(); the WhatsApp message already follows SOP §12.1 (name, product ID, image, link).
 */
const whatsappUrl = buildWhatsAppUrl(
  site.whatsapp,
  buildOrderMessage({
    name: "Aparajita Neel Jamdani Saree",
    sku: "ANG-SR-1042",
    slug: "aparajita-neel-jamdani-saree",
    imageUrl: absoluteUrl("/images/shop/aparajita-neel-jamdani.jpg"),
  }),
);

const highlight = "flex items-center gap-3 rounded-xl bg-white p-3 ring-1 ring-blush-200/70";

export function ProductSummary() {
  return (
    <div className="flex flex-col gap-6 lg:sticky lg:top-32">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-small leading-4 font-medium text-cocoa-500">
          <li>
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/products" className="hover:text-ink">
              Shop
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/categories/sarees" className="hover:text-ink">
              Sarees
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="font-semibold text-ink">
            Aparajita Neel Jamdani
          </li>
        </ol>
      </nav>

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="tag bg-sand-100 text-ink">Bestseller</span>
          <span className="rounded-full bg-[#e3f6ea] px-2.5 py-1 type-label text-[#11633a]">● In stock</span>
        </div>
        <p className="type-eyebrow text-khaki-700">Dhakai Jamdani • Phulia handloom</p>
        <h1 className="font-display text-[2rem] leading-[1.15] font-bold tracking-[-0.02em] text-balance text-ink sm:text-[2.5rem]">
          Aparajita Neel Jamdani Saree
        </h1>
        <p className="flex items-center gap-2 type-small text-cocoa-700">
          <span className="flex items-center gap-1 type-price text-ink">
            <Image src="/icons/product/star.svg" alt="" width={15} height={15} />
            4.9
          </span>
          <span aria-hidden className="text-cocoa-200">
            |
          </span>
          48 reviews
          <span aria-hidden className="text-cocoa-200">
            |
          </span>
          Product ID: ANG-SR-1042
        </p>
      </div>

      <div className="flex flex-wrap items-end gap-3 border-y border-dashed border-blush-300 py-5">
        <p className="font-display text-[2rem] leading-none font-bold text-ink">₹4,499</p>
        <s className="type-lead text-cocoa-500">
          <span className="sr-only">Was </span>₹5,999
        </s>
        <span className="rounded-md bg-crimson px-2 py-1 type-label text-white">25% off</span>
        <p className="w-full type-small text-cocoa-500">Inclusive of all taxes</p>
      </div>

      <p className="type-body leading-6 text-cocoa-700">
        A feather-light Dhakai Jamdani in aparajita blue, hand-woven on Phulia looms with tiny butis that look
        embroidered but are woven in, thread by thread. Easy to drape from office addas to Puja evenings.
      </p>

      <ul className="grid gap-3 sm:grid-cols-2">
        <li className={highlight}>
          <span className="flex size-9 items-center justify-center rounded-lg bg-blush-100 text-lg">🧵</span>
          <span className="type-small text-cocoa-700">
            <strong className="block font-semibold text-ink">Fine cotton, 100 count</strong>Breathable, all-day comfort
          </span>
        </li>
        <li className={highlight}>
          <span className="flex size-9 items-center justify-center rounded-lg bg-blush-100 text-lg">📏</span>
          <span className="type-small text-cocoa-700">
            <strong className="block font-semibold text-ink">6.3 m with blouse piece</strong>Unstitched blouse 0.8 m
          </span>
        </li>
      </ul>

      {/* Order buttons */}
      <div className="grid gap-3 sm:grid-cols-2">
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 rounded-lg bg-whatsapp px-6 py-4 type-button text-white shadow-[0_12px_24px_-10px_rgb(18_140_74/0.8)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusty-rose"
          >
            <WhatsAppIcon className="size-5" />
            Order on WhatsApp
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
        <button
          type="button"
          className="flex items-center justify-center gap-2.5 rounded-lg bg-maroon px-6 py-4 type-button text-white shadow-[0_12px_24px_-10px_rgb(67_21_31/0.7)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusty-rose"
        >
          <Image src="/icons/header/cart.svg" alt="" width={20} height={20} className="brightness-0 invert" />
          Add to cart
        </button>
      </div>

      <button
        type="button"
        className="flex items-center justify-center gap-2 self-start rounded-lg px-3 py-2 text-small leading-4 font-semibold text-maroon transition-colors hover:bg-blush-100"
      >
        <Image src="/icons/product/heart.svg" alt="" width={18} height={18} />
        Add to wishlist
      </button>

      {/* Delivery notes */}
      <ul className="flex flex-col gap-3 rounded-xl bg-sand-100/50 p-4 type-small text-cocoa-700 ring-1 ring-sand-200/60">
        <li className="flex items-start gap-3">
          <Image src="/icons/home/truck.svg" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
          <span>
            <strong className="font-semibold text-ink">Pan-India delivery by Delhivery.</strong> Free above ₹1,499.
          </span>
        </li>
        <li className="flex items-start gap-3">
          <Image src="/icons/home/badge-check.svg" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
          <span>
            <strong className="font-semibold text-ink">Authentic handloom</strong> with its loom certificate.
          </span>
        </li>
      </ul>
    </div>
  );
}
