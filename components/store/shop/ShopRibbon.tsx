import Image from "next/image";

/**
 * Thin ink ribbon under the Shop banner, from Figma "ANGIKA - Shop Collections" → Editorial Ribbon Separator
 * (node 615:2212). Static UI (SOP §15.1).
 */
export function ShopRibbon() {
  return (
    <div className="bg-ink py-2">
      <ul className="mx-auto flex max-w-page flex-wrap items-center justify-center gap-x-8 gap-y-1 px-4 type-eyebrow text-sand-100 md:justify-between">
        <li className="flex items-center gap-2">
          <span aria-hidden className="size-2 rounded-xl bg-coral" />
          Authentic Bengal looms
        </li>
        <li className="hidden md:block">✦ Handwoven with heritage pride ✦</li>
        <li className="flex items-center gap-2">
          <Image src="/icons/shop/bolt.svg" alt="" width={14} height={14} />
          Express Puja shipping across India
        </li>
      </ul>
    </div>
  );
}
