import Image from "next/image";

/**
 * Reassurance ribbon at the bottom of the Shop page, from Figma "ANGIKA - Shop Collections" →
 * Reassurance Guarantee Ribbon (node 615:2761). Static UI (SOP §15.1).
 */
export function ShopGuarantees() {
  return (
    <section aria-label="Our guarantees" className="relative overflow-hidden rounded-2xl bg-sand-100/50 p-8 shadow-xs">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-maroon via-gold to-maroon" />

      <ul className="grid gap-6 md:grid-cols-3">
        <li className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-maroon drop-shadow-xs">
            <Image src="/icons/shop/guarantee-authentic.svg" alt="" width={24} height={24} />
          </span>
          <div className="flex flex-col gap-0.5">
            <h2 className="font-display text-base leading-6 font-semibold text-ink">100% Handloom Authenticity</h2>
            <p className="type-small text-khaki-700">
              Sourced directly from certified artisan clusters across Nadia, Phulia, and Bankura.
            </p>
          </div>
        </li>
        <li className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-maroon drop-shadow-xs">
            <Image src="/icons/shop/guarantee-alterations.svg" alt="" width={24} height={24} />
          </span>
          <div className="flex flex-col gap-0.5">
            <h2 className="font-display text-base leading-6 font-semibold text-ink">
              Free Alterations &amp; Blouse Fitting
            </h2>
            <p className="type-small text-khaki-700">
              Complimentary fall-piko edging and custom-fit kurti tailoring with every order.
            </p>
          </div>
        </li>
        <li className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-maroon drop-shadow-xs">
            <Image src="/icons/shop/guarantee-returns.svg" alt="" width={24} height={24} />
          </span>
          <div className="flex flex-col gap-0.5">
            <h2 className="font-display text-base leading-6 font-semibold text-ink">7-Day Hassle-Free Returns</h2>
            <p className="type-small text-khaki-700">
              Instant doorstep pickup and direct UPI refunds for worry-free festival shopping.
            </p>
          </div>
        </li>
      </ul>
    </section>
  );
}
