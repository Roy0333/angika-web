import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { requireCustomer } from "@/lib/auth/guards";
import { getCustomerProfile } from "@/lib/db/customers";
import { getWishlistCount } from "@/lib/db/wishlist";
import { getWhatsAppNumber } from "@/lib/db/settings";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ProfileForm } from "@/components/account/ProfileForm";
import { CountPill } from "@/components/store/layout/HeaderBadges";
import { AccountHeader } from "@/components/account/AccountHeader";
import { AccountSidebar } from "@/components/account/AccountSidebar";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

export const metadata: Metadata = {
  title: "My profile",
  robots: { index: false, follow: false },
};

const card = "rounded-xl bg-white p-6 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70 sm:p-8";

const tile =
  "group flex flex-col gap-1 rounded-xl bg-blush-100 p-5 ring-1 ring-blush-200 transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-blush-200";

/**
 * Profile page ("/account", login required). Customers view and update their name (SOP §1.2).
 * The session is checked with requireCustomer() inside <Suspense>; proxy.ts only does an optimistic redirect.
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
        <Suspense fallback={<AccountSkeleton />}>
          <AccountContent />
        </Suspense>
      </div>
    </section>
  );
}

async function AccountContent() {
  const customer = await requireCustomer("/account");
  const [profile, wishlistCount, whatsappNumber] = await Promise.all([
    getCustomerProfile(customer.id),
    getWishlistCount(customer.id),
    getWhatsAppNumber(),
  ]);
  const memberSince = profile
    ? new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" }).format(profile.createdAt)
    : null;
  const whatsappUrl = buildWhatsAppUrl(whatsappNumber, "Hello Angika, I need help with my order.");

  return (
    <>
      <AccountSidebar active="profile" customer={customer} />

      <div className="flex flex-col gap-8">
        {/* Personal details */}
        <div className={card}>
          <div className="flex flex-col gap-1 border-b border-dashed border-blush-300 pb-5">
            <p className="type-label text-khaki-700">Account</p>
            <h2 className="font-display text-[22px] leading-[30px] font-semibold text-ink">Personal details</h2>
          </div>

          <ProfileForm
            name={profile?.name ?? customer.name}
            email={profile?.email ?? customer.email}
            phone={profile?.phone ?? customer.phone}
            memberSince={memberSince}
          />
        </div>

        {/* Quick access */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Link href="/wishlist" className={tile}>
            <span className="font-display text-stat leading-9 font-semibold text-ink">{wishlistCount}</span>
            <span className="type-price text-ink">Saved in wishlist</span>
            <span className="type-small text-cocoa-500 group-hover:text-maroon">View wishlist →</span>
          </Link>
          <Link href="/cart" className={tile}>
            <span className="flex h-9 items-center">
              <CountPill kind="cart" />
            </span>
            <span className="type-price text-ink">Items in cart</span>
            <span className="type-small text-cocoa-500 group-hover:text-maroon">Go to cart →</span>
          </Link>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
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
          )}
        </div>
      </div>
    </>
  );
}

function AccountSkeleton() {
  return (
    <>
      <div className="h-64 animate-pulse rounded-xl bg-white ring-1 ring-blush-200/70" />
      <div className="h-96 animate-pulse rounded-xl bg-white ring-1 ring-blush-200/70" />
    </>
  );
}
