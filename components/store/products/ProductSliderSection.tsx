import Image from "next/image";
import { CardSlider } from "@/components/shared/CardSlider";
import { ProductCard } from "@/components/store/products/ProductCard";
import type { ProductCardData } from "@/types/product";

type ProductSliderSectionProps = {
  /** Unique id: names the heading and the slider's Previous/Next buttons. */
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  products: ProductCardData[];
  whatsappNumber: string;
  /** Accessible name of the carousel. */
  label: string;
};

/**
 * Heading row with Previous/Next arrows and a Swiper slider of product cards, from Figma "ANGIKA - Home" →
 * Section 3 (node 1:875). Used for the home bestsellers and "You may also like" on product pages.
 */
export function ProductSliderSection({
  id,
  eyebrow,
  title,
  description,
  products,
  whatsappNumber,
  label,
}: ProductSliderSectionProps) {
  if (products.length === 0) return null;

  return (
    <section aria-labelledby={`${id}-heading`} className="bg-blush-100 section-y">
      <div className="container-page flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-1">
            {eyebrow && (
              <p className="flex items-center gap-2 type-eyebrow text-coral">
                <Image src="/icons/home/sparkle.svg" alt="" width={20} height={20} />
                {eyebrow}
              </p>
            )}
            <h2 id={`${id}-heading`} className="pt-1 type-h2 text-ink">
              {title}
            </h2>
            {description && <p className="type-body leading-[22px] text-cocoa-700">{description}</p>}
          </div>

          <div className="flex items-center gap-2">
            <button type="button" aria-label="Previous products" className={`${id}-prev btn-icon`}>
              <Image src="/icons/home/chevron-left.svg" alt="" width={20} height={20} />
            </button>
            <button type="button" aria-label="Next products" className={`${id}-next btn-icon`}>
              <Image src="/icons/home/chevron-right.svg" alt="" width={20} height={20} />
            </button>
          </div>
        </div>

        <CardSlider prevEl={`.${id}-prev`} nextEl={`.${id}-next`} label={label}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} whatsappNumber={whatsappNumber} />
          ))}
        </CardSlider>
      </div>
    </section>
  );
}
