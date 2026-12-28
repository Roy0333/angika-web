import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { isOrderable } from "@/lib/inventory";
import { toWhatsAppProduct } from "@/lib/whatsapp";
import { WhatsAppEnquiry } from "@/components/shared/WhatsAppEnquiry";
import { ProductPhoto } from "@/components/shared/ProductPhoto";
import { AddToCartButton } from "@/components/store/products/AddToCartButton";
import { WishlistButton } from "@/components/store/products/WishlistButton";
import type { ProductCardData } from "@/types/product";

/**
 * Product card from Figma "ANGIKA - Home" → Section 3 → Product 1 (node 1:898).
 * Also used for the Shop, category, Exclusive and wishlist grids.
 * The badge, origin, style label, rating and MRP show only when the product has them. Products that can't be
 * ordered now show "Sold out" and their WhatsApp button asks when they'll be back (SOP §6.2, §12.1).
 * The Kurtis and Sarees home sections use their own cards: KurtiCard and SareeCard.
 */

type ProductCardProps = {
  product: ProductCardData;
  /** Business WhatsApp number, from getWhatsAppNumber() on the server. */
  whatsappNumber: string;
  priority?: boolean;
};

export function ProductCard({ product, whatsappNumber, priority }: ProductCardProps) {
  const href = `/products/${product.slug}`;
  const orderable = isOrderable(product);
  const label = product.styleLabel ?? product.category?.name;

  return (
    <article className="card-product">
      {/* Image with tags and wishlist button */}
      <div className="media-portrait">
        <Link href={href} aria-label={product.name} className="absolute inset-0">
          <ProductPhoto
            image={product.mainImage}
            name={product.name}
            priority={priority}
            sizes="(min-width: 1024px) 373px, (min-width: 640px) 50vw, 100vw"
            className={orderable ? "" : "opacity-70 grayscale-[40%]"}
          />
        </Link>
        {!orderable ? (
          <span className="absolute top-3 left-3 tag bg-ink/85 text-white">Sold out</span>
        ) : (
          product.badge && <span className="absolute top-3 left-3 tag bg-sand-100 text-ink">{product.badge}</span>
        )}
        <WishlistButton
          productId={product.id}
          slug={product.slug}
          name={product.name}
          className="absolute top-3 right-3"
        />
        {product.origin && (
          <span className="absolute bottom-2.5 left-2.5 rounded-xs bg-blush-50/90 px-2 py-0.5 text-[10px] leading-[15px] font-medium tracking-widest text-khaki-700 uppercase backdrop-blur-xs">
            {product.origin}
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between pt-4">
        <div className="flex flex-col gap-1">
          {(label || product.rating) && (
            <div className="flex items-center justify-between gap-2">
              <p className="text-label font-bold text-khaki-700 uppercase">{label}</p>
              {product.rating && (
                <p className="flex items-center gap-0.5 type-price text-ink">
                  <Image src="/icons/product/star.svg" alt="" width={15} height={15} />
                  {product.rating.value.toFixed(1)} <span className="sr-only">out of 5 from</span>(
                  {product.rating.count})
                </p>
              )}
            </div>
          )}
          <h3 className="truncate type-title text-ink">
            <Link href={href} className="hover:underline">
              {product.name}
            </Link>
          </h3>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
          <div className="flex flex-col gap-1">
            <p className="flex items-baseline gap-2">
              <span className="type-price text-ink">{formatPrice(product.price)}</span>
              {product.compareAtPrice && (
                <s className="type-small text-cocoa-500">
                  <span className="sr-only">Was </span>
                  {formatPrice(product.compareAtPrice)}
                </s>
              )}
            </p>
            {product.discountPercent && (
              <p className="text-[10px] leading-[15px] font-bold text-crimson uppercase">
                {product.discountPercent}% off
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <WhatsAppEnquiry
              number={whatsappNumber}
              name={product.name}
              product={toWhatsAppProduct(product)}
              askAvailability={!orderable}
            />
            <AddToCartButton
              productId={product.id}
              slug={product.slug}
              orderable={orderable}
              className="btn-solid"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
