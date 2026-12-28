import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlponaBackground } from "@/components/shared/AlponaBackground";

type BannerImage = { src: string; alt: string };

type PageBannerProps = {
  /** id for the <h1>, used by the section's aria-labelledby. */
  headingId: string;
  /** Current page label shown last in the breadcrumb, e.g. "Shop". */
  crumb: string;
  /** Short caps line above the heading. */
  eyebrow: string;
  title: ReactNode;
  description: string;
  /** Tall photo in the collage (portrait images work best). */
  primaryImage: BannerImage;
  /** Smaller photo that overlaps the bottom-left of the main one. */
  secondaryImage: BannerImage;
  /** Optional row under the intro: quick links, pills or buttons. */
  children?: ReactNode;
};

/**
 * Shared top banner for inner store pages (Shop, Contact): maroon background with soft glows, breadcrumb,
 * heading, intro and an overlapping two-photo collage. Content comes from each page (usually an editable banner, see ContentBanner).
 */
export function PageBanner({
  headingId,
  crumb,
  eyebrow,
  title,
  description,
  primaryImage,
  secondaryImage,
  children,
}: PageBannerProps) {
  return (
    <section aria-labelledby={headingId} className="relative isolate overflow-hidden bg-maroon text-blush-50">
      {/* Atmosphere: warm glows and a fine dotted texture */}
      <div aria-hidden className="absolute -top-32 -left-24 -z-10 size-[28rem] rounded-full bg-coral/25 blur-[110px]" />
      <div
        aria-hidden
        className="absolute -right-24 -bottom-40 -z-10 size-[30rem] rounded-full bg-gold/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] mask-l-from-40% bg-size-[20px_20px]"
      />

      {/* Bengali alpona drawing itself, centred behind the banner */}
      <AlponaBackground className="absolute top-1/2 left-1/2 -z-10 size-[40rem] -translate-x-1/2 -translate-y-1/2 text-white/30 sm:size-[46rem] lg:size-[52rem]" />
      <div className="container-page grid items-center gap-12 py-14 lg:grid-cols-12 lg:py-20">
        {/* Copy */}
        <div className="flex flex-col items-start gap-5 lg:col-span-7">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-small leading-4 font-medium text-blush-300 ring-1 ring-white/15 backdrop-blur-sm">
              <li>
                <Link href="/" className="flex items-center gap-1.5 transition-colors hover:text-white">
                  <Image src="/icons/shop/home.svg" alt="" width={14} height={14} className="brightness-0 invert" />
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-blush-300/50">
                /
              </li>
              <li aria-current="page" className="font-semibold text-white">
                {crumb}
              </li>
            </ol>
          </nav>

          {eyebrow && (
            <p className="flex items-center gap-2 type-eyebrow text-sand-100">
              <span aria-hidden className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-coral opacity-70 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-coral" />
              </span>
              {eyebrow}
            </p>
          )}

          <h1
            id={headingId}
            className="font-display text-[2.5rem] leading-[1.1] font-bold tracking-[-0.025em] text-balance text-blush-50 sm:text-[3.25rem] lg:text-[3.75rem]"
          >
            {title}
          </h1>

          <p className="max-w-xl type-lead text-pretty text-blush-300">{description}</p>

          {children && <div className="pt-2">{children}</div>}
        </div>

        {/* Photo collage */}
        <div className="relative hidden h-[25rem] md:block lg:col-span-5 lg:h-[27rem]">
          <div className="absolute top-0 right-4 aspect-[4/5] h-full rotate-2 overflow-hidden rounded-2xl shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ring-4 ring-white/10 lg:right-0">
            <Image
              src={primaryImage.src}
              alt={primaryImage.alt}
              fill
              priority
              sizes="(min-width: 1024px) 350px, 320px"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/40 via-transparent to-transparent" />
          </div>
          <div className="absolute bottom-0 left-0 aspect-[4/3] w-60 -rotate-6 overflow-hidden rounded-xl shadow-[0_24px_48px_-16px_rgb(0_0_0/0.65)] ring-4 ring-blush-50 lg:-left-4">
            <Image src={secondaryImage.src} alt={secondaryImage.alt} fill sizes="240px" className="object-cover" />
          </div>
          <Image
            src="/icons/home/sparkle.svg"
            alt=""
            width={36}
            height={36}
            className="absolute top-6 left-10 brightness-0 invert opacity-70 motion-safe:animate-pulse"
          />
        </div>
      </div>

      {/* Gold hairline to close the banner */}
      <div aria-hidden className="h-px bg-linear-to-r from-transparent via-gold/70 to-transparent" />
    </section>
  );
}
