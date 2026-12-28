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
 * Saree card from Figma "ANGIKA - Home" → Section 5: Sarees Section → Saree 1 (node 615:3348).
 * Artisan badge on the image, a district • weave line (origin), the short description and a solid "Drape it"
 * button (add to cart) below a dashed divider.
 */

type SareeCardProps = {
  product: ProductCardData;
  whatsappNumber: string;
};

export function SareeCard({ product, whatsappNumber }: SareeCardProps) {
  const href = `/products/${product.slug}`;
  const orderable = isOrderable(product);
  const badge = orderable ? product.badge : "Sold out";

  return (
    <article className="card-product justify-between">
      <div className="flex flex-col gap-1">
        {/* Image with artisan badge */}
        <div className="mb-3 media-portrait">
          <Link href={href} aria-label={product.name} className="absolute inset-0">
            <ProductPhoto
              image={product.mainImage}
              name={product.name}
              sizes="(min-width: 1024px) 264px, (min-width: 640px) 50vw, 100vw"
            />
          </Link>
          {badge && (
            <span className="absolute top-2 left-2 rounded-xl bg-blush-50/90 px-2.5 py-1 text-label font-bold text-ink">
              <span aria-hidden>✦ </span>
              {badge}
            </span>
          )}
          <WishlistButton
            productId={product.id}
            slug={product.slug}
            name={product.name}
            className="absolute right-2 bottom-2"
          />
        </div>

        {(product.origin || product.styleLabel) && (
          <p className="text-label font-bold text-khaki-700 uppercase">{product.origin ?? product.styleLabel}</p>
        )}
        <h3 className="type-title text-ink">
          <Link href={href} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        {product.shortDescription && <p className="type-small text-cocoa-700">{product.shortDescription}</p>}
      </div>

      {/* Price and drape */}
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
            label="Drape it"
            className="btn-solid"
          />
        </div>
      </div>
    </article>
  );
}
