import Image from "next/image";
import Link from "next/link";
import { WhatsAppEnquiry } from "@/components/shared/WhatsAppEnquiry";

/**
 * Saree card from Figma "ANGIKA - Home" → Section 5: Sarees Section → Saree 1 (node 615:3348).
 * Artisan badge on the image, a district • weave line, a short description and a solid "Drape it"
 * button below a dashed divider.
 * Static UI (SOP §15.1): the content is passed in as hard-coded values by SareesSection.
 * The "Drape it" button is wired to the WhatsApp order flow when the frontend is made dynamic.
 */

type SareeCardProps = {
  href: string;
  image: string;
  imageAlt: string;
  /** Artisan badge on the image, shown after "✦" ("Handwoven in Phulia"). */
  badge: string;
  /** District and weave line above the title ("Nadia District • Jamdani"). */
  origin: string;
  title: string;
  description: string;
  price: string;
};

export function SareeCard({ href, image, imageAlt, badge, origin, title, description, price }: SareeCardProps) {
  return (
    <article className="card-product justify-between">
      <div className="flex flex-col gap-1">
        {/* Image with artisan badge */}
        <div className="mb-3 media-portrait">
          <Link href={href} aria-label={title} className="absolute inset-0">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 264px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </Link>
          <span className="absolute top-2 left-2 rounded-xl bg-blush-50/90 px-2.5 py-1 text-label font-bold text-ink">
            <span aria-hidden>✦ </span>
            {badge}
          </span>
        </div>

        <p className="text-label font-bold text-khaki-700 uppercase">{origin}</p>
        <h3 className="type-title text-ink">
          <Link href={href} className="hover:underline">
            {title}
          </Link>
        </h3>
        <p className="type-small text-cocoa-700">{description}</p>
      </div>

      {/* Price and drape */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-cocoa-200/30 pt-4">
        <p className="type-price text-ink">{price}</p>
        <div className="flex items-center gap-2">
          <WhatsAppEnquiry name={title} imagePath={image} href={href} />
          <button type="button" className="btn-solid">
            Drape it
          </button>
        </div>
      </div>
    </article>
  );
}
