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
 * Kurti card from Figma "ANGIKA - Home" → Section 4: Kurtis Section → Kurti 1 (node 615:3252).
 * Mood tag on the image (the product's badge, else its style label), the style tip under the title and a soft
 * "Add" button below a dashed divider.
 */

type KurtiCardProps = {
  product: ProductCardData;
  whatsappNumber: string;
};

export function KurtiCard({ product, whatsappNumber }: KurtiCardProps) {
  const href = `/products/${product.slug}`;
  const orderable = isOrderable(product);
  const mood = orderable ? (product.badge ?? product.styleLabel) : "Sold out";

  return (
    <article className="card-product justify-between">
      <div className="flex flex-col gap-1">
        {/* Image with mood tag */}
        <div className="media-portrait">
          <Link href={href} aria-label={product.name} className="absolute inset-0">
            <ProductPhoto
              image={product.mainImage}
              name={product.name}
              sizes="(min-width: 1024px) 264px, (min-width: 640px) 50vw, 100vw"
            />
          </Link>
          {mood && (
            <span className="absolute bottom-2 left-2 rounded-xs bg-blush-50/90 px-2 py-0.5 text-label font-bold text-ink uppercase">
              {mood}
            </span>
          )}
          <WishlistButton
            productId={product.id}
            slug={product.slug}
            name={product.name}
            className="absolute top-2 right-2"
          />
        </div>

        <h3 className="pt-2 type-title text-ink">
          <Link href={href} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        {(product.styleTip || product.shortDescription) && (
          <p className="type-small text-khaki-700">
            {product.styleTip ? (
              <>
                <strong className="font-bold text-ink">Style tip:</strong> {product.styleTip}
              </>
            ) : (
              product.shortDescription
            )}
          </p>
        )}
      </div>

      {/* Price and add */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-cocoa-200/30 pt-4">
        <p className="type-price text-ink">{formatPrice(product.price)}</p>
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
            label="Add"
            soldOutLabel="Sold out"
            className="btn bg-blush-200 px-3 py-1.5 tracking-normal text-ink hover:bg-blush-300"
          />
        </div>
      </div>
    </article>
  );
}
