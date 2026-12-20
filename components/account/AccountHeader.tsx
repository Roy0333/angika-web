import Image from "next/image";
import Link from "next/link";
import { AlponaBackground } from "@/components/shared/AlponaBackground";

type AccountHeaderProps = {
  /** id for the <h1>, used by the page section's aria-labelledby. */
  headingId: string;
  /** Last breadcrumb item, e.g. "Wishlist". */
  crumb: string;
  title: string;
  description: string;
};

/**
 * Compact maroon header for account pages (profile, wishlist) and the cart: breadcrumb, heading and intro.
 * A slimmer sibling of PageBanner, without the photo collage.
 */
export function AccountHeader({ headingId, crumb, title, description }: AccountHeaderProps) {
  return (
    <div className="relative isolate overflow-hidden bg-maroon text-blush-50">
      <div aria-hidden className="absolute -top-24 -left-20 -z-10 size-80 rounded-full bg-coral/25 blur-[100px]" />
      <div aria-hidden className="absolute -right-20 -bottom-32 -z-10 size-96 rounded-full bg-gold/20 blur-[110px]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] mask-l-from-40% bg-size-[20px_20px]"
      />

      {/* Bengali alpona drawing itself, centred behind the header */}
      <AlponaBackground className="absolute top-1/2 left-1/2 -z-10 size-[36rem] -translate-x-1/2 -translate-y-1/2 text-white/25 lg:size-[42rem]" />
      <div className="container-page flex flex-col items-start gap-4 py-10 lg:py-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-small leading-4 font-medium text-blush-300 ring-1 ring-white/15">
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
        <h1
          id={headingId}
          className="font-display text-[2.25rem] leading-[1.1] font-bold tracking-[-0.025em] text-blush-50 sm:text-[2.75rem]"
        >
          {title}
        </h1>
        <p className="max-w-xl type-lead text-pretty text-blush-300">{description}</p>
      </div>
      <div aria-hidden className="h-px bg-linear-to-r from-transparent via-gold/70 to-transparent" />
    </div>
  );
}
