import Image from "next/image";
import Link from "next/link";
import { WhatsAppEnquiry } from "@/components/shared/WhatsAppEnquiry";

/**
 * Kurti card from Figma "ANGIKA - Home" → Section 4: Kurtis Section → Kurti 1 (node 615:3252).
 * Mood tag on the image, a style tip under the title and a soft "Add" button below a dashed divider.
 * Static UI (SOP §15.1): the content is passed in as hard-coded values by KurtisSection.
 * The "Add" button is wired to the WhatsApp order flow when the frontend is made dynamic.
 */

type KurtiCardProps = {
  href: string;
  image: string;
  imageAlt: string;
  /** Mood tag on the image ("Office ready"). */
  mood: string;
  title: string;
  /** Text after "Style tip:". */
  styleTip: string;
  price: string;
};

export function KurtiCard({ href, image, imageAlt, mood, title, styleTip, price }: KurtiCardProps) {
  return (
    <article className="card-product justify-between">
      <div className="flex flex-col gap-1">
        {/* Image with mood tag */}
        <div className="media-portrait">
          <Link href={href} aria-label={title} className="absolute inset-0">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 264px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </Link>
          <span className="absolute bottom-2 left-2 rounded-xs bg-blush-50/90 px-2 py-0.5 text-label font-bold text-ink uppercase">
            {mood}
          </span>
        </div>

        <h3 className="pt-2 type-title text-ink">
          <Link href={href} className="hover:underline">
            {title}
          </Link>
        </h3>
        <p className="type-small text-khaki-700">
          <strong className="font-bold text-ink">Style tip:</strong> {styleTip}
        </p>
      </div>

      {/* Price and add */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-cocoa-200/30 pt-4">
        <p className="type-price text-ink">{price}</p>
        <div className="flex items-center gap-2">
          <WhatsAppEnquiry name={title} imagePath={image} href={href} />
          <button type="button" className="btn bg-blush-200 px-3 py-1.5 tracking-normal text-ink hover:bg-blush-300">
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
