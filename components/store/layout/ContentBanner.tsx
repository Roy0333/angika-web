import type { ReactNode } from "react";
import { getContent } from "@/lib/db/content";
import { PageBanner } from "@/components/store/layout/PageBanner";

type ContentBannerProps = {
  contentKey: "shop.banner" | "exclusive.banner" | "contact.banner";
  headingId: string;
  crumb: string;
  /** Overrides for pages that reuse a banner with their own heading (category pages). */
  title?: string;
  description?: string;
  children?: ReactNode;
};

/** PageBanner filled from an editable banner section (SOP §8.7): eyebrow, title + italic highlight, images. */
export async function ContentBanner({ contentKey, headingId, crumb, title, description, children }: ContentBannerProps) {
  const banner = await getContent(contentKey);
  return (
    <PageBanner
      headingId={headingId}
      crumb={crumb}
      eyebrow={banner.eyebrow}
      title={
        title ?? (
          <>
            {banner.title}{" "}
            {banner.titleHighlight && <span className="font-semibold text-sand-100 italic">{banner.titleHighlight}</span>}
          </>
        )
      }
      description={description ?? banner.description}
      primaryImage={{ src: banner.primaryImage.url, alt: banner.primaryImage.alt }}
      secondaryImage={{ src: banner.secondaryImage.url, alt: banner.secondaryImage.alt }}
    >
      {children}
    </PageBanner>
  );
}
