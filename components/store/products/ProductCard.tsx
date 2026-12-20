import Image from "next/image";
import Link from "next/link";
import { WhatsAppEnquiry } from "@/components/shared/WhatsAppEnquiry";

/**
 * Product card from Figma "ANGIKA - Home" → Section 3 → Product 1 (node 1:898).
 * Also used for the 9-product grid on the Shop page (Figma "ANGIKA - Shop Collections", node 615:2433).
 *
 * Static UI (SOP §15.1): every prop is optional and defaults to the Bestsellers card's hard-coded content,
 * so `<ProductCard />` renders that card. It becomes data-driven (product, wishlist state, WhatsApp order
 * link) when the frontend is made dynamic.
 * The Kurtis and Sarees home sections use their own cards: KurtiCard and SareeCard.
 */

type ProductCardProps = {
  href?: string;
  image?: string;
  imageAlt?: string;
  /** Sticker at the top left of the image ("Bor-approved"); "" hides it. */
  tag?: string;
  /** Fabric or loom tag at the bottom left of the image ("Phulia handloom"). */
  provenance?: string;
  /** Small caps line above the title ("Dhakai Weave"). */
  label?: string;
  rating?: { value: string; count: number };
  title?: string;
  price?: string;
  /** Struck-through old price; "" hides it. */
  compareAtPrice?: string;
  /** Discount line under the price ("25% off"). */
  discount?: string;
};

export function ProductCard({
  href = "/products/alpana-dhakai-jamdani",
  image = "/images/products/alpana-dhakai-jamdani.jpg",
  imageAlt = "Alpana Dhakai Jamdani saree",
  tag = "Bor-approved",
  provenance,
  label = "Dhakai Weave",
  rating = { value: "4.9", count: 128 },
  title = "Alpana Dhakai Jamdani",
  price = "₹3,899",
  compareAtPrice = "₹4,999",
  discount,
}: ProductCardProps) {
  return (
    <article className="card-product">
      {/* Image with tags and wishlist button */}
      <div className="media-portrait">
        <Link href={href} aria-label={title} className="absolute inset-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1024px) 373px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </Link>
        {tag && <span className="absolute top-3 left-3 tag bg-sand-100 text-ink">{tag}</span>}
        <button
          type="button"
          aria-label={`Add ${title} to wishlist`}
          className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-xl bg-blush-50/90 shadow-sm transition-colors hover:bg-blush-50"
        >
          <Image src="/icons/product/heart.svg" alt="" width={18} height={18} />
        </button>
        {provenance && (
          <span className="absolute bottom-2.5 left-2.5 rounded-xs bg-blush-50/90 px-2 py-0.5 text-[10px] leading-[15px] font-medium tracking-widest text-khaki-700 uppercase backdrop-blur-xs">
            {provenance}
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between pt-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-label font-bold text-khaki-700 uppercase">{label}</p>
            <p className="flex items-center gap-0.5 type-price text-ink">
              <Image src="/icons/product/star.svg" alt="" width={15} height={15} />
              {rating.value} <span className="sr-only">out of 5 from</span>({rating.count})
            </p>
          </div>
          <h3 className="truncate type-title text-ink">
            <Link href={href} className="hover:underline">
              {title}
            </Link>
          </h3>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
          <div className="flex flex-col gap-1">
            <p className="flex items-baseline gap-2">
              <span className="type-price text-ink">{price}</span>
              {compareAtPrice && (
                <s className="type-small text-cocoa-500">
                  <span className="sr-only">Was </span>
                  {compareAtPrice}
                </s>
              )}
            </p>
            {discount && <p className="text-[10px] leading-[15px] font-bold text-crimson uppercase">{discount}</p>}
          </div>
          {/* Design shows "Add to cart"; ordering is via WhatsApp per the SOP, so this is wired up later. */}
          <div className="flex items-center gap-2">
            <WhatsAppEnquiry name={title} imagePath={image} href={href} />
            <button type="button" className="btn-solid">
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
