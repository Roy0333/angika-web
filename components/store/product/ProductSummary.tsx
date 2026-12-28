import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { isOrderable, stockStatusLabel } from "@/lib/inventory";
import { getOrderUrl, toWhatsAppProduct } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { AddToCartButton } from "@/components/store/products/AddToCartButton";
import { WishlistButton } from "@/components/store/products/WishlistButton";
import type { ProductDetail } from "@/types/product";

/**
 * Right column of the product page: breadcrumb, name, rating, price, stock, highlights (first two specs), the two
 * order buttons (WhatsApp and Add to cart), wishlist and delivery notes. The WhatsApp message follows SOP §12.1
 * (name, product ID, image, link); products that can't be ordered now ask when they'll be back instead.
 */
type ProductSummaryProps = {
  product: ProductDetail;
  whatsappNumber: string;
  deliveryNote: string | null;
};

const stockStyles = {
  IN_STOCK: "bg-[#e3f6ea] text-[#11633a]",
  LOW_STOCK: "bg-sand-100 text-khaki-700",
  OUT_OF_STOCK: "bg-blush-200 text-crimson",
} as const;

const highlightIcons = ["🧵", "📏", "🌿", "✨"];

const highlight = "flex items-center gap-3 rounded-xl bg-white p-3 ring-1 ring-blush-200/70";

export function ProductSummary({ product, whatsappNumber, deliveryNote }: ProductSummaryProps) {
  const orderable = isOrderable(product);
  const whatsappUrl = getOrderUrl(whatsappNumber, toWhatsAppProduct(product), { askAvailability: !orderable });
  const stockLabel =
    product.availability === "AVAILABLE"
      ? stockStatusLabel[product.stockStatus]
      : product.availability === "OUT_OF_STOCK"
        ? "Out of stock"
        : "Unavailable";
  const stockStyle = product.availability === "AVAILABLE" ? stockStyles[product.stockStatus] : stockStyles.OUT_OF_STOCK;
  const eyebrow = [product.styleLabel, product.origin].filter(Boolean).join(" • ");
  const highlights = product.specs.slice(0, 2);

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
          {product.category && (
            <>
              <li>
                <Link href={`/categories/${product.category.slug}`} className="hover:text-ink">
                  {product.category.name}
                </Link>
              </li>
              <li aria-hidden>/</li>
            </>
          )}
          <li aria-current="page" className="font-semibold text-ink">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {product.badge && <span className="tag bg-sand-100 text-ink">{product.badge}</span>}
          <span className={`rounded-full px-2.5 py-1 type-label ${stockStyle}`}>● {stockLabel}</span>
        </div>
        {eyebrow && <p className="type-eyebrow text-khaki-700">{eyebrow}</p>}
        <h1 className="font-display text-[2rem] leading-[1.15] font-bold tracking-[-0.02em] text-balance text-ink sm:text-[2.5rem]">
          {product.name}
        </h1>
        <p className="flex flex-wrap items-center gap-2 type-small text-cocoa-700">
          {product.rating && (
            <>
              <span className="flex items-center gap-1 type-price text-ink">
                <Image src="/icons/product/star.svg" alt="" width={15} height={15} />
                {product.rating.value.toFixed(1)}
              </span>
              <span aria-hidden className="text-cocoa-200">
                |
              </span>
              {product.rating.count} {product.rating.count === 1 ? "review" : "reviews"}
              <span aria-hidden className="text-cocoa-200">
                |
              </span>
            </>
          )}
          Product ID: {product.sku}
        </p>
      </div>

      <div className="flex flex-wrap items-end gap-3 border-y border-dashed border-blush-300 py-5">
        <p className="font-display text-[2rem] leading-none font-bold text-ink">{formatPrice(product.price)}</p>
        {product.compareAtPrice && (
          <s className="type-lead text-cocoa-500">
            <span className="sr-only">Was </span>
            {formatPrice(product.compareAtPrice)}
          </s>
        )}
        {product.discountPercent && (
          <span className="rounded-md bg-crimson px-2 py-1 type-label text-white">{product.discountPercent}% off</span>
        )}
        <p className="w-full type-small text-cocoa-500">Inclusive of all taxes</p>
      </div>

      {product.shortDescription && <p className="type-body leading-6 text-cocoa-700">{product.shortDescription}</p>}

      {highlights.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {highlights.map((spec, i) => (
            <li key={spec.label} className={highlight}>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-blush-100 text-lg">
                {highlightIcons[i]}
              </span>
              <span className="type-small text-cocoa-700">
                <strong className="block font-semibold text-ink">{spec.value}</strong>
                {spec.label}
              </span>
            </li>
          ))}
        </ul>
      )}

      {product.styleTip && (
        <p className="rounded-xl bg-blush-100 px-4 py-3 type-small text-cocoa-700">
          <strong className="font-bold text-ink">Style tip:</strong> {product.styleTip}
        </p>
      )}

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
            {orderable ? "Order on WhatsApp" : "Ask on WhatsApp"}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
        <AddToCartButton
          productId={product.id}
          slug={product.slug}
          orderable={orderable}
          className="flex items-center justify-center gap-2.5 rounded-lg bg-maroon px-6 py-4 type-button text-white shadow-[0_12px_24px_-10px_rgb(67_21_31/0.7)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusty-rose"
          icon={<Image src="/icons/header/cart.svg" alt="" width={20} height={20} className="brightness-0 invert" />}
        />
      </div>

      <WishlistButton productId={product.id} slug={product.slug} name={product.name} variant="text" />

      {/* Delivery notes */}
      <ul className="flex flex-col gap-3 rounded-xl bg-sand-100/50 p-4 type-small text-cocoa-700 ring-1 ring-sand-200/60">
        <li className="flex items-start gap-3">
          <Image src="/icons/home/truck.svg" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
          <span>
            <strong className="font-semibold text-ink">{deliveryNote || "Pan-India delivery."}</strong> Delivery and
            payment are confirmed on WhatsApp.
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
