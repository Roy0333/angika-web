import Image from "next/image";
import Link from "next/link";

type AccountSidebarProps = {
  /** Page to highlight. */
  active: "profile" | "wishlist";
};

const link =
  "flex items-center justify-between gap-3 rounded-lg px-3.5 py-3 text-small leading-4 font-semibold transition-colors";

/**
 * Account side navigation: customer card plus links to Profile, Wishlist and Cart, and Logout.
 * Static UI (SOP §15.1): name, email and counts are hard-coded; Logout is wired to Auth.js in Phase 8.
 */
export function AccountSidebar({ active }: AccountSidebarProps) {
  return (
    <aside
      aria-label="Account"
      className="flex flex-col gap-4 self-start rounded-xl bg-white p-4 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70 lg:sticky lg:top-32"
    >
      <div className="flex items-center gap-3 rounded-lg bg-blush-100 p-3">
        <Image
          src="/images/header-profile.jpg"
          alt=""
          width={48}
          height={48}
          className="size-12 rounded-full object-cover ring-2 ring-white"
        />
        <div className="min-w-0">
          <p className="truncate type-title text-ink">Taniya Sen</p>
          <p className="truncate type-small text-cocoa-500">taniya@kolkatamail.com</p>
        </div>
      </div>

      <nav aria-label="Account pages">
        <ul className="flex flex-col gap-1">
          <li>
            <Link
              href="/account"
              aria-current={active === "profile" ? "page" : undefined}
              className={`${link} ${active === "profile" ? "bg-blush-300 text-ink" : "text-cocoa-700 hover:bg-blush-100 hover:text-ink"}`}
            >
              My profile
            </Link>
          </li>
          <li>
            <Link
              href="/wishlist"
              aria-current={active === "wishlist" ? "page" : undefined}
              className={`${link} ${active === "wishlist" ? "bg-blush-300 text-ink" : "text-cocoa-700 hover:bg-blush-100 hover:text-ink"}`}
            >
              Wishlist
              <span className="rounded-full bg-oxblood px-2 py-0.5 text-[10px] font-bold text-white">3</span>
            </Link>
          </li>
          <li>
            <Link href="/cart" className={`${link} text-cocoa-700 hover:bg-blush-100 hover:text-ink`}>
              Cart
              <span className="rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold text-white">3</span>
            </Link>
          </li>
          <li className="mt-1 border-t border-dashed border-blush-300 pt-2">
            {/* Signs out with Auth.js once customer accounts are dynamic (SOP Phase 8). */}
            <button type="button" className={`${link} w-full text-crimson hover:bg-blush-100`}>
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
