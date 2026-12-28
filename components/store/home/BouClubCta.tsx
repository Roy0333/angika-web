import Image from "next/image";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

/**
 * Home "Bou Club" call-to-action from Figma "ANGIKA - Home" → Section 8: CTA Section (node 615:3546).
 * Joining the Bou Club means creating an account: the form opens /register with the email filled in.
 */
export function BouClubCta() {
  return (
    <section aria-labelledby="bou-club-heading" className="bg-sand-100 py-12">
      <div className="container-page">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center sm:px-8">
          <p className="flex items-center gap-2 rounded-xl bg-white px-3.5 py-1.5 type-label text-ink drop-shadow-xs">
            <span aria-hidden className="flex size-4 items-center justify-center">
              <Image src="/icons/home/star-badge.svg" alt="" width={13} height={13} />
            </span>
            The Bou Club privilege
          </p>

          <h2 id="bou-club-heading" className="type-h2 tracking-[-0.025em] text-ink">
            Ready to be the main character this Pujo?
          </h2>

          <p className="max-w-xl type-lead leading-7 text-khaki-600">
            Join 15,000+ young Bengali women in the Bou Club. Receive secret preview drops, invitations to Malda pop-up
            addas, and an instant 10% off coupon code for your first parcel.
          </p>

          <form action="/register" method="get" className="flex w-full max-w-md flex-col gap-3 pt-4 sm:flex-row">
            <label htmlFor="bou-club-email" className="sr-only">
              Email address
            </label>
            <input
              id="bou-club-email"
              type="email"
              name="email"
              autoComplete="email"
              required
              placeholder="Enter your email address..."
              className="min-w-0 flex-1 rounded-xs bg-white px-4 py-4 type-body leading-normal text-ink shadow-xs placeholder:text-cocoa-500 focus-visible:outline-2 focus-visible:outline-dusty-rose"
            />
            <button type="submit" className="btn bg-ink px-6 py-3.5 text-white shadow-sm hover:bg-maroon">
              Join the Bou Club
            </button>
          </form>

          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-6">
            <li className="flex items-center gap-2 type-label text-khaki-600">
              <Image src="/icons/home/badge-check.svg" alt="" width={18} height={18} />
              Authentic handloom
            </li>
            <li className="flex items-center gap-2 type-label text-khaki-600">
              <Image src="/icons/home/truck.svg" alt="" width={18} height={18} />
              Pan-India delivery by Delhivery
            </li>
            <li className="flex items-center gap-2 type-label text-khaki-600">
              <WhatsAppIcon className="size-[18px]" />
              Easy ordering on WhatsApp
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
