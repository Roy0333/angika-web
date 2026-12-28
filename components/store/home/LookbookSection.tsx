import Image from "next/image";
import { getContent, getLookbookPhotos } from "@/lib/db/content";

/**
 * Home "Where Style Meets Art" community lookbook from Figma "ANGIKA - Home" →
 * Section 7: Editorial Collage & Masonry Gallery (node 615:3488).
 * Heading from content "home.lookbook"; photos are the admin's published lookbook (SOP §8.7), laid out in a
 * 12-column bento grid that repeats every four photos (7+5, then 5+7). Hidden while there are no photos.
 */

/** Look of each position in the repeating group of four, from the design. */
const layouts = [
  { span: "lg:col-span-7", sizes: "(min-width: 1024px) 690px, 100vw", tag: "left-4 bg-blush-50/90 text-ink backdrop-blur-xs", large: true },
  { span: "lg:col-span-5", sizes: "(min-width: 1024px) 482px, 100vw", tag: "right-4 bg-oxblood text-blush-50", large: false },
  { span: "lg:col-span-5", sizes: "(min-width: 1024px) 482px, 100vw", tag: "left-4 bg-blush-50/90 text-ink backdrop-blur-xs", large: false },
  { span: "lg:col-span-7", sizes: "(min-width: 1024px) 690px, 100vw", tag: "right-4 bg-sand-100 text-maroon", large: true },
];

export async function LookbookSection() {
  const [content, photos] = await Promise.all([getContent("home.lookbook"), getLookbookPhotos()]);
  if (photos.length === 0) return null;

  return (
    <section aria-labelledby="lookbook-heading" className="section-y-lg">
      <div className="container-page flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-1">
            {content.eyebrow && (
              <p className="flex items-center gap-2 type-eyebrow text-coral">
                <Image src="/icons/home/camera.svg" alt="" width={20} height={20} />
                {content.eyebrow}
              </p>
            )}
            <h2 id="lookbook-heading" className="pt-1 type-h2 text-ink">
              {content.title}
            </h2>
            {content.description && <p className="type-body leading-5.5 text-cocoa-700">{content.description}</p>}
          </div>

          {content.instagramUrl && content.instagramLabel && (
            <a
              href={content.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 type-button text-ink hover:underline"
            >
              {content.instagramLabel}
              <Image src="/icons/home/external-link.svg" alt="" width={16} height={16} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>

        {/* Masonry-style bento grid: 7+5 columns, then 5+7 */}
        <div className="grid gap-6 lg:auto-rows-[510px] lg:grid-cols-12">
          {photos.map((photo, i) => {
            const layout = layouts[i % layouts.length];
            const credit = photo.handle
              ? `@${photo.handle.replace(/^@/, "")}${photo.wearing ? ` in ${photo.wearing}` : ""}`
              : photo.wearing;
            return (
              <figure
                key={photo.id}
                className={`group relative h-96 overflow-hidden rounded-2xl bg-blush-200 shadow-md ring-1 ring-blush-200/60 transition-shadow duration-300 hover:shadow-2xl sm:h-[510px] lg:h-auto ${layout.span}`}
              >
                <Image
                  src={photo.imageUrl}
                  alt={photo.altText ?? photo.caption ?? "Customer wearing Angika"}
                  fill
                  sizes={layout.sizes}
                  className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                />
                <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/0 via-50% to-ink/0" />
                {photo.location && (
                  <span
                    className={`absolute top-4 rounded-xl px-3 py-1 text-label font-bold uppercase ${layout.tag}`}
                  >
                    {photo.location}
                  </span>
                )}
                {(photo.caption || credit) && (
                  <figcaption className="absolute inset-x-6 bottom-6">
                    {photo.caption && (
                      <p
                        className={
                          layout.large
                            ? "font-display text-[22px] leading-[30px] font-medium text-blush-50"
                            : "type-title text-blush-50"
                        }
                      >
                        {photo.caption}
                      </p>
                    )}
                    {credit && <p className="type-small text-blush-300/90">{credit}</p>}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
