import Link from "next/link";

type FilterChipsProps = {
  /** First chip means "everything" and links to `href`; the others link to `href` filtered by that tag. */
  chips: string[];
  href: string;
  label: string;
  /** Background of the inactive chips. */
  tone: "blush" | "white";
};

/** Tag shortcuts under a home section heading ("All Moods", "College Adda", …), linking into the shop. */
export function FilterChips({ chips, href, label, tone }: FilterChipsProps) {
  if (chips.length === 0) return null;
  const [all, ...tags] = chips;
  const inactive =
    tone === "blush" ? "bg-blush-200 text-ink hover:bg-blush-300" : "bg-white text-ink hover:bg-blush-50";
  const base = "rounded-xl px-4 py-2 text-small leading-4 font-semibold tracking-wide transition-colors";
  const join = href.includes("?") ? "&" : "?";

  return (
    <nav aria-label={label} className="flex flex-wrap items-center justify-center gap-2.5 pt-8">
      <Link href={href} className={`${base} bg-ink text-white drop-shadow-xs`}>
        {all}
      </Link>
      {tags.map((tag) => (
        <Link key={tag} href={`${href}${join}tags=${encodeURIComponent(tag.toLowerCase())}`} className={`${base} ${inactive}`}>
          {tag}
        </Link>
      ))}
    </nav>
  );
}
