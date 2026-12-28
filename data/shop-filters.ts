/**
 * Tag-based filter groups for the Shop sidebar. Every option filters by a product tag (admin app → product → Tags),
 * so values must be lowercase tags exactly as saved on products. A product matches when it has any checked tag.
 * Add, rename or remove options here; groups with no options are hidden.
 */
export type TagOption = { tag: string; label: string; swatch?: string };
export type TagGroup = { id: string; title: string; style: "checkbox" | "swatch" | "pill"; options: TagOption[] };

export const shopTagGroups: TagGroup[] = [
  {
    id: "weave",
    title: "Weave & Fabric",
    style: "checkbox",
    options: [
      { tag: "cotton", label: "Pure Cotton" },
      { tag: "tant", label: "Tant Handloom" },
      { tag: "jamdani", label: "Dhakai Jamdani" },
      { tag: "bishnupur silk", label: "Bishnupuri Silk" },
      { tag: "baluchari", label: "Baluchari" },
      { tag: "mulmul", label: "Linen & Mulmul" },
      { tag: "kantha", label: "Kantha Work" },
      { tag: "silk", label: "Silk" },
    ],
  },
  {
    id: "palette",
    title: "Palette",
    style: "swatch",
    options: [
      { tag: "maroon", label: "Maroon", swatch: "#43151f" },
      { tag: "red", label: "Sindoor", swatch: "#b3202a" },
      { tag: "cream", label: "Cream", swatch: "#f3e6c8" },
      { tag: "mustard", label: "Mustard", swatch: "#d9a521" },
      { tag: "indigo", label: "Indigo", swatch: "#1a365d" },
      { tag: "rust", label: "Rust", swatch: "#c05621" },
      { tag: "green", label: "Forest", swatch: "#22543d" },
      { tag: "white", label: "White", swatch: "#ffffff" },
    ],
  },
  {
    id: "occasion",
    title: "Occasion",
    style: "pill",
    options: [
      { tag: "puja", label: "Puja Special" },
      { tag: "festive", label: "Festive" },
      { tag: "wedding", label: "Wedding Guest" },
      { tag: "college adda", label: "College Adda" },
      { tag: "office ready", label: "Office Ready" },
      { tag: "everyday", label: "Everyday" },
    ],
  },
];

/** Label for a tag in the active-filter chips: the option label when known, else the tag itself. */
export function tagLabel(tag: string) {
  for (const group of shopTagGroups) {
    const option = group.options.find((o) => o.tag === tag);
    if (option) return option.label;
  }
  return tag.replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Price slider bounds in rupees. The top value means "no limit". */
export const PRICE_SLIDER = { min: 500, max: 10000, step: 100 };
