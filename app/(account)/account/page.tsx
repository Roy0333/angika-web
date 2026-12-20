import type { Metadata } from "next";
import Link from "next/link";
import { AccountHeader } from "@/components/account/AccountHeader";
import { AccountSidebar } from "@/components/account/AccountSidebar";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

export const metadata: Metadata = {
  title: "My profile",
  robots: { index: false, follow: false },
};

const field =
  "w-full rounded-md border border-transparent bg-blush-100 px-4 py-3 type-body leading-normal text-ink outline-none transition-[background-color,border-color,box-shadow] duration-200 placeholder:text-cocoa-500/80 hover:border-blush-300 focus:border-dusty-rose/60 focus:bg-white focus:ring-4 focus:ring-blush-200";

const card = "rounded-xl bg-white p-6 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70 sm:p-8";

const tile =
  "group flex flex-col gap-1 rounded-xl bg-blush-100 p-5 ring-1 ring-blush-200 transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-blush-200";

/**
 * Profile page ("/account", login required). Customers view and update their name (SOP §1.2).
 * Static UI (SOP §15.1): details are hard-coded and the form is not wired up; Phase 8 adds requireCustomer()
 * and the update Server Action.
 */
export default function AccountPage() {
  return (
    <section aria-labelledby="profile-heading">
      <AccountHeader
        headingId="profile-heading"
        crumb="My profile"
        title="My Profile"
        description="Keep your details up to date so we can reach you about your orders on WhatsApp."
      />

      <div className="container-page grid gap-8 py-10 lg:grid-cols-[280px_1fr] lg:py-14">
        <AccountSidebar active="profile" />

        <div className="flex flex-col gap-8">
          {/* Personal details */}
          <div className={card}>
            <div className="flex flex-col gap-1 border-b border-dashed border-blush-300 pb-5">
              <p className="type-label text-khaki-700">Account</p>
              <h2 className="font-display text-[22px] leading-[30px] font-semibold text-ink">Personal details</h2>
            </div>

            <form className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2 sm:col-span-2">
                <label htmlFor="profile-name" className="text-small leading-4 font-semibold text-ink">
                  Full name
                </label>
                <input
                  id="profile-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  defaultValue="Taniya Sen"
                  className={field}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="profile-email" className="text-small leading-4 font-semibold text-ink">
                  Email address
                </label>
                <input
                  id="profile-email"
                  name="email"
                  type="email"
                  readOnly
                  aria-describedby="profile-email-note"
                  defaultValue="taniya@kolkatamail.com"
                  className={`${field} cursor-not-allowed text-cocoa-700 hover:border-transparent focus:bg-blush-100`}
                />
                <p id="profile-email-note" className="type-small text-cocoa-500">
                  Your login email can&apos;t be changed here.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="profile-phone" className="text-small leading-4 font-semibold text-ink">
                  Phone number <span className="font-normal text-cocoa-500">(optional)</span>
                </label>
                <input
                  id="profile-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  defaultValue="+91 98300 00000"
                  className={field}
                />
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2 sm:col-span-2">
                <button type="button" className="btn rounded-md bg-maroon px-6 py-3 text-white hover:bg-ink">
                  Save changes
                </button>
                <p className="type-small text-cocoa-500">Member since March 2025</p>
              </div>
            </form>
          </div>

          {/* Quick access */}
          <div className="grid gap-4 sm:grid-cols-3">
            <Link href="/wishlist" className={tile}>
              <span className="font-display text-stat leading-9 font-semibold text-ink">3</span>
              <span className="type-price text-ink">Saved in wishlist</span>
              <span className="type-small text-cocoa-500 group-hover:text-maroon">View wishlist →</span>
            </Link>
            <Link href="/cart" className={tile}>
              <span className="font-display text-stat leading-9 font-semibold text-ink">3</span>
              <span className="type-price text-ink">Items in cart</span>
              <span className="type-small text-cocoa-500 group-hover:text-maroon">Go to cart →</span>
            </Link>
            <a
              href="https://wa.me/916295351954"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-1 rounded-xl bg-whatsapp/10 p-5 ring-1 ring-whatsapp/30 transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-whatsapp/20"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-whatsapp text-white">
                <WhatsAppIcon className="size-5" />
              </span>
              <span className="pt-1 type-price text-ink">Need help?</span>
              <span className="type-small text-cocoa-500 group-hover:text-whatsapp-dark">
                Chat with us on WhatsApp →<span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
