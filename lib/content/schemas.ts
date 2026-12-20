import { z } from "zod";

/**
 * Editable website sections (PageContent rows). Each key has a Zod schema and a default equal to the original
 * design copy, so the site renders fully on an empty database and an admin can never save a shape that breaks
 * a layout. Shared by the admin API (validation) and lib/db/content.ts (reads).
 *
 * Image fields hold a URL (Cloudinary or a /images/... file in public/) plus alt text. When the admin app uploads a
 * new image it also sends `publicId`; the server checks it in Cloudinary before saving (lib/admin/content.ts).
 */

const text = (max: number) => z.string().trim().min(1, "Required").max(max);
const optionalText = (max: number) => z.string().trim().max(max).default("");
/** Site-relative path ("/products") or https URL. */
const href = z
  .string()
  .trim()
  .max(300)
  .refine((v) => /^\/(?!\/)/.test(v) || /^https:\/\//.test(v), "Use a path like /products or an https:// link");

export const contentImageSchema = z.object({
  url: z
    .string()
    .trim()
    .max(500)
    .refine((v) => /^\/(?!\/)/.test(v) || v.startsWith("https://res.cloudinary.com/"), "Upload the image first"),
  alt: text(200),
  /** Cloudinary public ID, sent by the admin app with newly uploaded images. */
  publicId: z.string().trim().max(255).optional(),
});
export type ContentImage = z.infer<typeof contentImageSchema>;

const link = z.object({ label: text(40), href });
const sectionHeading = { eyebrow: optionalText(80), title: text(120), description: optionalText(400) };

const bannerSchema = z.object({
  eyebrow: optionalText(80),
  /** The heading; `titleHighlight` is appended in italics (e.g. "Shop the" + "Collection"). */
  title: text(80),
  titleHighlight: optionalText(40),
  description: optionalText(400),
  primaryImage: contentImageSchema,
  secondaryImage: contentImageSchema,
});

export const contentSchemas = {
  "site.announcement": z.object({
    leftText: optionalText(40),
    message: text(200),
    /** Shown highlighted inside the message, e.g. a coupon code. */
    code: optionalText(30),
    codeSuffix: optionalText(60),
  }),

  "home.hero": z.object({
    chip: optionalText(60),
    kicker: optionalText(80),
    title: text(60),
    titleHighlight: optionalText(30),
    description: optionalText(400),
    primaryCta: link,
    secondaryCta: link,
    counters: z.array(z.object({ value: text(12), label: text(40) })).max(3),
    image: contentImageSchema,
    imageLabel: optionalText(40),
    imageCaption: optionalText(80),
    stickerTop: optionalText(20),
    stickerBottom: optionalText(20),
    marquee: z.array(text(60)).min(1).max(12),
  }),

  "home.bestsellers": z.object(sectionHeading),

  "home.kurtis": z.object({
    ...sectionHeading,
    chips: z.array(text(30)).max(8),
    cta: link,
  }),

  "home.sarees": z.object({
    ...sectionHeading,
    chips: z.array(text(30)).max(8),
    cta: link,
  }),

  "home.story": z.object({
    eyebrow: optionalText(80),
    title: text(120),
    lead: optionalText(600),
    body: optionalText(1200),
    image: contentImageSchema,
    quote: optionalText(200),
    quoteSource: optionalText(60),
    founderName: optionalText(60),
    founderRole: optionalText(80),
    badge: optionalText(40),
  }),

  "home.quality": z.object({
    ...sectionHeading,
    /** Exactly four pillars: the icons are fixed by position. */
    items: z.array(z.object({ title: text(60), description: text(300), tag: optionalText(40) })).length(4),
  }),

  "home.lookbook": z.object({
    ...sectionHeading,
    instagramLabel: optionalText(60),
    instagramUrl: z.union([z.literal(""), z.url().max(300)]).default(""),
  }),

  "shop.banner": bannerSchema,
  "exclusive.banner": bannerSchema,
  "contact.banner": bannerSchema,

  "exclusive.services": z.object({
    ...sectionHeading,
    steps: z.array(z.object({ title: text(60), description: text(200) })).max(4),
  }),

  "exclusive.topSelling": z.object(sectionHeading),
} as const;

export type ContentKey = keyof typeof contentSchemas;
export type ContentData<K extends ContentKey> = z.output<(typeof contentSchemas)[K]>;
export const CONTENT_KEYS = Object.keys(contentSchemas) as ContentKey[];

/** Human labels for the admin app's content list. */
export const contentLabels: Record<ContentKey, string> = {
  "site.announcement": "Announcement bar",
  "home.hero": "Home • Hero banner",
  "home.bestsellers": "Home • Bestsellers heading",
  "home.kurtis": "Home • Kurtis section",
  "home.sarees": "Home • Sarees section",
  "home.story": "Home • Our story",
  "home.quality": "Home • Quality pillars",
  "home.lookbook": "Home • Lookbook heading",
  "shop.banner": "Shop • Banner",
  "exclusive.banner": "Exclusive • Banner",
  "contact.banner": "Contact • Banner",
  "exclusive.services": "Exclusive • Wedding services intro",
  "exclusive.topSelling": "Exclusive • Top selling heading",
};

/** The original design copy. Used until an admin saves a section, and by the seed script. */
export const contentDefaults: { [K in ContentKey]: ContentData<K> } = {
  "site.announcement": {
    leftText: "মালদা • Bengal",
    message: "Free shipping above ₹1499 · Puja collection is live ✦ | Use code",
    code: "PUJO10",
    codeSuffix: "for 10% off",
  },
  "home.hero": {
    chip: "নতুন আগমন ✦ New drops",
    kicker: "Autumn / Festive Drop '25",
    title: "Bou Mode:",
    titleHighlight: "On",
    description:
      "Handpicked sarees & kurtis for the modern Bengali girl. Traditional weaves meets unapologetic Gen Z drip, crafted for pandal trails and sunlit rooftop addas.",
    primaryCta: { label: "Shop sarees", href: "/categories/sarees" },
    secondaryCta: { label: "Shop kurtis", href: "/categories/kurtis" },
    counters: [
      { value: "850+", label: "Weaver Families" },
      { value: "100%", label: "Pure Bengal Looms" },
      { value: "4.9★", label: "Gen Z Bou Rating" },
    ],
    image: { url: "/images/home/hero-look-of-the-week.jpg", alt: "Model in a Phulia Chanderi saree, Bor Edition" },
    imageLabel: "Look of the week",
    imageCaption: "Phulia Chanderi • Bor Edition",
    stickerTop: "PUJO '25",
    stickerBottom: "Exclusive",
    marquee: [
      "✦ Bengali handloom",
      "✦ Puja special",
      "✦ Bor-approved drapes",
      "✦ Tant & Jamdani",
      "✦ Zero hassle drapes",
    ],
  },
  "home.bestsellers": {
    eyebrow: "The crowd favorites",
    title: "Bor-Approved Bestsellers",
    description: "The drops running out fastest before Shashthi morning.",
  },
  "home.kurtis": {
    eyebrow: "Modern silhouettes",
    title: "Kurtis for Every Mood / মেজাজ",
    description:
      "From Coffee House debates to air-conditioned boardrooms—breezy cuts tailored for 35°C humidity with effortless chic.",
    chips: ["All Moods", "College Adda", "Office Ready", "Festive Glow", "Everyday Chic"],
    cta: { label: "View all kurtis", href: "/categories/kurtis" },
  },
  "home.sarees": {
    eyebrow: "Heritage weave archive",
    title: "Sarees That Tell Stories / বারো হাত গল্প",
    description:
      "Twelve yards of unspoken poetry. Each drape holds the signature rhythm of artisan looms across the Bengal delta.",
    chips: ["All Weaves", "Tant", "Jamdani", "Bishnupur Silk", "Kantha Stitch"],
    cta: { label: "View all sarees", href: "/categories/sarees" },
  },
  "home.story": {
    eyebrow: "Heritage reimagined",
    title: "Our Story / আমাদের গল্প",
    lead: "ANGIKA was born at the crossroad of traditional Bengal master-looms and Gen Z self-expression. We bridge the generational gap between the legendary artisans of Shantipur, Phulia, and Bishnupur and the bold wardrobes of today's youth.",
    body: "From breathable Tant and delicate Dhakai Jamdani to hand-embroidered Kantha silk, we strip away stiffness and celebrate pure draping freedom. Saree shouldn't be an exam you dread draping—it is wearable fine art you celebrate with sneakers, sunglasses, and midnight rolls.",
    image: { url: "/images/home/about-our-story.jpg", alt: "Handloom saree from the Santipur loom guild" },
    quote: "We don't just wear Bengal cotton; we carry centuries of rhythm in every pleat.",
    quoteSource: "Santipur Loom Guild",
    founderName: "Angana Mandal",
    founderRole: "Founder & Owner • Angika Malda",
    badge: "100% Ethical Looms",
  },
  "home.quality": {
    eyebrow: "Uncompromising craftsmanship",
    title: "Quality Is Our Focus",
    description:
      "From cluster sourcing to your doorstep packaging, here is why our threads outlast fast-fashion trends.",
    items: [
      {
        title: "Handloom Sourced",
        description:
          "Procured directly from weaver clusters in Phulia, Santipur & Bishnupur, cutting out three layers of middlemen.",
        tag: "Direct loom guild",
      },
      {
        title: "Skin-Friendly Fabrics",
        description:
          "100% pure breathable cotton and zero-chemical dyes meant for high tropical humidity without skin chafing.",
        tag: "Zero synthetic blend",
      },
      {
        title: "Artisan Crafted",
        description:
          "Slow fashion keeping centuries-old pit-looms operational, guaranteeing that each yard is individually hand-woven.",
        tag: "Ancestral heritage",
      },
      {
        title: "Easy Doorstep Swaps",
        description:
          "Hassle-free 7-day pickup and size adjustments across 19,000+ pin codes across India with zero questions asked.",
        tag: "Zero stress try-on",
      },
    ],
  },
  "home.lookbook": {
    eyebrow: "Community lookbook",
    title: "Where Style Meets Art / #BouByAngika",
    description: "Real Bengali women celebrating festivals, campus halls, and rooftop chai in our drapes.",
    instagramLabel: "Tag us on Instagram to be featured",
    instagramUrl: "https://www.instagram.com/",
  },
  "shop.banner": {
    eyebrow: "Autumn • Puja 2025 live",
    title: "Shop the",
    titleHighlight: "Collection",
    description:
      "Curated Bengal weaves, festive sarees, and easy-breezy daily kurtis crafted for Gen Z icons. From historic Dhakai looms to coffee-shop addas.",
    primaryImage: {
      url: "/images/shop/phulia-tant-laal-paar.jpg",
      alt: "Woman in a white Phulia Tant saree with red border at a Puja pandal",
    },
    secondaryImage: {
      url: "/images/shop/bishnupur-baluchari.jpg",
      alt: "Close-up of a maroon Baluchari silk saree with gold motifs",
    },
  },
  "exclusive.banner": {
    eyebrow: "Bespoke wedding atelier",
    title: "Made for Your",
    titleHighlight: "Biye",
    description:
      "Personalised Bengali wedding pieces, hand-made by our artisans: biyer piri, gach kouto, customised panjabi and alpona painted at your home.",
    primaryImage: {
      url: "/images/shop/kashful-white-mulmul.jpg",
      alt: "Woman in a white mulmul saree in a field of kash flowers",
    },
    secondaryImage: {
      url: "/images/home/sarees/katha-chitro-baluchari.jpg",
      alt: "Baluchari silk saree with woven story motifs",
    },
  },
  "contact.banner": {
    eyebrow: "Stay connected • Get in touch",
    title: "Let's Have an",
    titleHighlight: "Adda",
    description:
      "Have questions about saree lengths, kurti sizing, custom blouse stitching, or wholesale? Drop in for cha or write to us!",
    primaryImage: {
      url: "/images/shop/festive-anarkali-kurti.jpg",
      alt: "Woman twirling in a cream Anarkali kurti with a kantha yoke",
    },
    secondaryImage: {
      url: "/images/contact/flagship-studio.jpg",
      alt: "Inside the Angika flagship studio, with sarees on display and armchairs",
    },
  },
  "exclusive.services": {
    eyebrow: "শুভ বিবাহ • Made to order",
    title: "Personalised for Your Bengali Wedding",
    description:
      "From the piri you sit on to the alpona at your doorstep, our artisans hand-make every ritual piece with your names, colours and family traditions.",
    steps: [
      { title: "Share your idea", description: "Message us your date, names, colours and the pieces you need." },
      { title: "Approve the design", description: "We send you a sketch and a quote before any work starts." },
      { title: "Handmade for you", description: "Our artisans paint, stitch and finish every piece by hand." },
      {
        title: "Delivered or painted at home",
        description: "Pieces arrive before the big day; alpona is painted on site.",
      },
    ],
  },
  "exclusive.topSelling": {
    eyebrow: "Most loved",
    title: "Top Selling",
    description: "The sarees and kurtis our customers reorder most.",
  },
};

export function isContentKey(value: string): value is ContentKey {
  return value in contentSchemas;
}
