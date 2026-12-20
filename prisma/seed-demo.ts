/**
 * Demo storefront data: the products, hand-picked lists, lookbook photos, FAQs, wedding services and business
 * details shown in the original design, so the website looks complete before real products are uploaded.
 *
 * Usage: `npm run db:seed:demo` (after `npm run db:seed`, which creates the admin). Safe to run again: rows are
 * matched by SKU / slug / caption / question / name and updated, never duplicated.
 *
 * Demo images point at files in public/images (cloudinaryPublicId "demo/..."); replace them from the admin app.
 * Remove demo products before launch: archive, then delete them in the admin app.
 */
import { config } from "dotenv";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, type PlacementSlot, type ProductType } from "../lib/generated/prisma/client";

config({ path: ".env.local", quiet: true });

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

type DemoProduct = {
  sku: string;
  slug: string;
  name: string;
  type: ProductType;
  category: "sarees" | "kurtis";
  image: string;
  alt: string;
  price: number;
  mrp?: number;
  styleLabel?: string;
  origin?: string;
  badge?: string;
  styleTip?: string;
  short?: string;
  rating?: [number, number];
  tags: string[];
  stock?: number;
};

const products: DemoProduct[] = [
  // Shop page
  {
    sku: "ANG-SR-1042",
    slug: "aparajita-neel-jamdani-saree",
    name: "Aparajita Neel Jamdani Saree",
    type: "SAREE",
    category: "sarees",
    image: "/images/shop/aparajita-neel-jamdani.jpg",
    alt: "Woman in an indigo Aparajita Neel Jamdani saree",
    price: 4499,
    mrp: 5999,
    styleLabel: "Dhakai Jamdani",
    origin: "Phulia handloom",
    badge: "Bor-approved ✦",
    rating: [4.9, 48],
    tags: ["jamdani", "cotton", "indigo", "festive"],
    short:
      "A feather-light Dhakai Jamdani in aparajita blue, hand-woven on Phulia looms with tiny butis woven in, thread by thread.",
  },
  {
    sku: "ANG-KT-2210",
    slug: "sonartari-golden-silk-kurti",
    name: "Sonartari Golden Silk Kurti",
    type: "KURTI",
    category: "kurtis",
    image: "/images/shop/sonartari-golden-silk-kurti.jpg",
    alt: "Woman in a mustard Sonartari silk kurti in a courtyard",
    price: 1850,
    mrp: 2200,
    styleLabel: "Fusion Kurti",
    origin: "Raw silk blend",
    badge: "Trending ✦",
    rating: [4.8, 32],
    tags: ["silk", "mustard", "festive"],
  },
  {
    sku: "ANG-SR-1043",
    slug: "phulia-tant-traditional-laal-paar",
    name: "Phulia Tant Traditional Laal-Paar Saree",
    type: "SAREE",
    category: "sarees",
    image: "/images/shop/phulia-tant-laal-paar.jpg",
    alt: "Woman in a white Phulia Tant saree with red border at a Puja pandal",
    price: 2199,
    mrp: 2800,
    styleLabel: "Tant Saree",
    origin: "Phulia loom",
    badge: "Puja hit",
    rating: [5.0, 95],
    tags: ["tant", "cotton", "white", "red", "puja"],
  },
  {
    sku: "ANG-SR-1044",
    slug: "kashful-white-mulmul-saree",
    name: "Kashful White Mulmul Saree",
    type: "SAREE",
    category: "sarees",
    image: "/images/shop/kashful-white-mulmul.jpg",
    alt: "Woman in a white mulmul saree in a field of kash flowers",
    price: 3250,
    mrp: 3999,
    styleLabel: "Mulmul Saree",
    origin: "Pure mulmul",
    badge: "Bou-ready",
    rating: [4.7, 27],
    tags: ["mulmul", "cotton", "white", "everyday"],
  },
  {
    sku: "ANG-KT-2211",
    slug: "adda-chic-short-angrakha-kurti",
    name: "Adda-Chic Short Angrakha Kurti",
    type: "KURTI",
    category: "kurtis",
    image: "/images/shop/adda-chic-angrakha-kurti.jpg",
    alt: "Friends laughing on college steps, one in a rust Angrakha kurti",
    price: 1499,
    mrp: 1999,
    styleLabel: "Campus Ready",
    origin: "Breathable cotton",
    badge: "Campus pick",
    rating: [4.9, 61],
    tags: ["cotton", "rust", "college adda"],
  },
  {
    sku: "ANG-SR-1045",
    slug: "bishnupur-baluchari-saree",
    name: "Bishnupur Baluchari Silk Saree",
    type: "SAREE",
    category: "sarees",
    image: "/images/shop/bishnupur-baluchari.jpg",
    alt: "Close-up of a maroon Baluchari silk saree with gold motifs",
    price: 6800,
    mrp: 8500,
    styleLabel: "Baluchari Heritage",
    origin: "Bishnupur silk",
    badge: "Artisan weave",
    rating: [5.0, 18],
    tags: ["baluchari", "silk", "maroon", "wedding"],
  },
  {
    sku: "ANG-SR-1046",
    slug: "nodi-tire-pastel-indigo-saree",
    name: "Nodi-Tire Pastel Indigo Saree",
    type: "SAREE",
    category: "sarees",
    image: "/images/shop/nodi-tire-pastel-indigo.jpg",
    alt: "Woman in a pastel indigo saree sitting by the river",
    price: 2750,
    mrp: 3200,
    styleLabel: "Everyday Drapes",
    origin: "Handspun cotton",
    rating: [4.6, 19],
    tags: ["cotton", "indigo", "everyday"],
  },
  {
    sku: "ANG-KT-2212",
    slug: "festive-anarkali-kurti",
    name: "Festive Anarkali Kurti with Kantha Yoke",
    type: "KURTI",
    category: "kurtis",
    image: "/images/shop/festive-anarkali-kurti.jpg",
    alt: "Woman twirling in a cream Anarkali kurti with a kantha yoke",
    price: 2399,
    mrp: 2999,
    styleLabel: "Kantha Stitch",
    origin: "Hand kantha yoke",
    rating: [4.8, 42],
    tags: ["kantha", "cream", "festive"],
  },
  {
    sku: "ANG-SR-1047",
    slug: "ganga-jamuna-border-saree",
    name: "Ganga-Jamuna Border Saree",
    type: "SAREE",
    category: "sarees",
    image: "/images/shop/ganga-jamuna-border.jpg",
    alt: "Woman in a cream saree with a green and red Ganga-Jamuna border",
    price: 3899,
    mrp: 4600,
    styleLabel: "Artisan Special",
    origin: "Ganga Jamuna weave",
    badge: "Limited edition",
    rating: [4.9, 53],
    tags: ["cotton", "cream", "festive"],
  },
  // Home: Kurtis for every mood
  {
    sku: "ANG-KT-2213",
    slug: "nirobota-pine-kurti",
    name: "Nirobota Pine Kurti",
    type: "KURTI",
    category: "kurtis",
    image: "/images/home/kurtis/nirobota-pine.jpg",
    alt: "Nirobota Pine Kurti in deep green cotton",
    price: 1499,
    badge: "Office ready",
    styleTip: "Pair with off-white cigarette pants and tan loafers.",
    tags: ["cotton", "green", "office ready"],
  },
  {
    sku: "ANG-KT-2214",
    slug: "golap-bari-flared-kurti",
    name: "Golap-Bari Flared Kurti",
    type: "KURTI",
    category: "kurtis",
    image: "/images/home/kurtis/golap-bari-flared.jpg",
    alt: "Golap-Bari Flared Kurti in red block print",
    price: 1899,
    badge: "Festive glow",
    styleTip: "Layer with chunky silver bangles & juttis.",
    tags: ["block print", "red", "festive glow"],
  },
  {
    sku: "ANG-KT-2215",
    slug: "chhayanat-sunshine-kurti",
    name: "Chhayanat Sunshine Kurti",
    type: "KURTI",
    category: "kurtis",
    image: "/images/home/kurtis/chhayanat-sunshine.jpg",
    alt: "Chhayanat Sunshine Kurti in mustard yellow",
    price: 1199,
    badge: "College adda",
    styleTip: "Throw over wide-leg vintage denims & canvas sneakers.",
    tags: ["cotton", "mustard", "college adda"],
  },
  {
    sku: "ANG-KT-2216",
    slug: "boipara-asymmetric-tunic",
    name: "Boipara Asymmetric Tunic",
    type: "KURTI",
    category: "kurtis",
    image: "/images/home/kurtis/boipara-tunic.jpg",
    alt: "Boipara Asymmetric Tunic in off-white",
    price: 1550,
    badge: "Everyday chic",
    styleTip: "Minimal brass hoops and a leather book satchel.",
    tags: ["cotton", "off-white", "everyday chic"],
  },
  // Home: Sarees that tell stories
  {
    sku: "ANG-SR-1048",
    slug: "glantha-shefali-jamdani",
    name: "Glantha Shefali Jamdani",
    type: "SAREE",
    category: "sarees",
    image: "/images/home/sarees/glantha-shefali-jamdani.jpg",
    alt: "Glantha Shefali Jamdani saree in blush pink",
    price: 4600,
    badge: "Handwoven in Phulia",
    origin: "Nadia District • Jamdani",
    short: "Takes 22 days of manual loom shuttle labor with 100-count combed cotton.",
    tags: ["jamdani", "cotton", "pink"],
  },
  {
    sku: "ANG-SR-1049",
    slug: "boshonto-baul-tant",
    name: "Boshonto Baul Tant",
    type: "SAREE",
    category: "sarees",
    image: "/images/home/sarees/boshonto-baul-tant.jpg",
    alt: "Boshonto Baul Tant saree in mustard with black border",
    price: 2850,
    badge: "Artisans of Dhaniakhali",
    origin: "Hooghly District • Tant",
    short: "Stiff breathable weave that softens organically after the first gentle rice wash.",
    tags: ["tant", "cotton", "mustard"],
  },
  {
    sku: "ANG-SR-1050",
    slug: "mayurpankhi-bishnupur-silk",
    name: "Mayurpankhi Bishnupur Silk",
    type: "SAREE",
    category: "sarees",
    image: "/images/home/sarees/mayurpankhi-bishnupur-silk.jpg",
    alt: "Mayurpankhi Bishnupur Silk saree in purple and gold",
    price: 6900,
    badge: "Silk Mark Certified",
    origin: "Bankura • Mulberry Silk",
    short: "Featherlight pure mulberry silk that glides across shoulders effortlessly.",
    tags: ["bishnupur silk", "silk", "purple"],
  },
  {
    sku: "ANG-SR-1051",
    slug: "katha-chitro-baluchari",
    name: "Katha-Chitro Baluchari",
    type: "SAREE",
    category: "sarees",
    image: "/images/home/sarees/katha-chitro-baluchari.jpg",
    alt: "Katha-Chitro Baluchari silk saree in rust with narrative motifs",
    price: 8499,
    badge: "Baluchar Heritage Guild",
    origin: "Murshidabad • Baluchari",
    short: "Narrative jacquard silk depicting centuries of folk lore, woven for milestone celebrations.",
    tags: ["baluchari", "silk", "rust", "wedding"],
  },
];

const placements: Record<PlacementSlot, string[]> = {
  HOME_BESTSELLERS: ["ANG-SR-1042", "ANG-SR-1043", "ANG-KT-2210", "ANG-SR-1044", "ANG-KT-2211", "ANG-SR-1045"],
  HOME_KURTIS: ["ANG-KT-2213", "ANG-KT-2214", "ANG-KT-2215", "ANG-KT-2216"],
  HOME_SAREES: ["ANG-SR-1048", "ANG-SR-1049", "ANG-SR-1050", "ANG-SR-1051"],
  EXCLUSIVE_TOP_SELLING: ["ANG-SR-1042", "ANG-KT-2210", "ANG-SR-1043", "ANG-KT-2211", "ANG-SR-1044", "ANG-SR-1046"],
};

const sareeSpecs = [
  { label: "Length", value: "6.3 m including 0.8 m blouse piece" },
  { label: "Width", value: "46 inches" },
];
const sareeCare = [
  "Dry clean for the first wash; after that, a gentle hand wash in cold water.",
  "Dry in shade, away from direct sun.",
  "Iron on medium heat from the reverse side.",
];
const kurtiCare = ["Hand wash or gentle machine wash in cold water.", "Dry in shade; iron on medium heat."];

const lookbook = [
  {
    image: "/images/home/lookbook/pandal-hopping.jpg",
    alt: "Two women in white and red sarees laughing in front of a Durga Puja pandal",
    caption: "Pandal Hopping in Sneaker Drapes",
    location: "Maddox Square • Saptami night",
    handle: "ananya_kolkata",
    wearing: "our Alpana Dhakai",
  },
  {
    image: "/images/home/lookbook/campus-adda.jpg",
    alt: "Three friends in colourful kurtis sharing coffee on campus steps",
    caption: "Jadavpur Coffee Club",
    location: "#CollegeAdda",
    handle: "titas_creative",
    wearing: "Chhayanat Kurti",
  },
  {
    image: "/images/home/lookbook/rooftop-chai.jpg",
    alt: "Woman in an indigo saree holding chai on a rooftop at sunset",
    caption: "Golden Hour Monologue",
    location: "Rooftop chai • 5:45 PM",
    handle: "shreya_drapes",
    wearing: "Meghbalika Indigo",
  },
  {
    image: "/images/home/lookbook/bridesmaid-glam.jpg",
    alt: "Woman in a red silk saree adjusting her hair in front of an ornate mirror",
    caption: "Bridesmaid Energy on Max",
    location: "Bor-side glam",
    handle: "ishani_b",
    wearing: "Mon-Kemon Mulberry",
  },
];

const faqs = [
  {
    question: "How long does shipping take across India?",
    answer:
      "Express delivery arrives in 2–4 business days across metro cities (Delhi, Mumbai, Bengaluru, Chennai, Hyderabad). Standard pan-India delivery takes 4–6 business days. Same-day rush delivery is available across Malda for orders placed before 1:00 PM!",
  },
  {
    question: "Do you offer Fall, Pico, and Custom Blouse Stitching?",
    answer:
      "Yes. Every saree can be finished with fall and pico before it ships, and our in-house tailors stitch blouses to your measurements. Share your size details on WhatsApp or at the studio.",
  },
  {
    question: "What is your return & exchange policy?",
    answer:
      "Unworn pieces with their tags can be returned or exchanged within 7 days of delivery. Custom-stitched blouses and altered pieces cannot be returned.",
  },
  {
    question: "Are these authentic Bengal handlooms?",
    answer:
      "Yes. We source directly from weaving clusters in Nadia, Bishnupur, Phulia and Shantipur, and every handloom saree comes with its loom certificate.",
  },
  {
    question: "Can I book a personalized styling session at the studio?",
    answer:
      "Of course. Message our WhatsApp concierge to book a slot, and our stylists will help you drape and choose pieces over a cup of cha.",
  },
];

const services = [
  {
    name: "Biyer Piri",
    bengaliName: "বিয়ের পিঁড়ি",
    description: "Wooden wedding seats for the bride and groom, painted with alpona motifs and your names.",
    note: "Made to order",
  },
  {
    name: "Gach Kouto",
    bengaliName: "গাছ কৌটো",
    description: "The traditional tree-shaped sindoor kouto, hand-painted and finished with the couple's initials.",
    note: "Made to order",
  },
  {
    name: "Customised Panjabi",
    bengaliName: "পাঞ্জাবি",
    description:
      "Panjabis for the groom and family, stitched to measure with kantha or zari work matched to the bride's saree.",
    note: "Made to order",
  },
  {
    name: "Alpona at Your Home",
    bengaliName: "আলপনা",
    description: "Our artists come to your home to paint traditional alpona for gaye holud, biye and bou bhaat.",
    note: "Book a visit",
  },
];

async function main() {
  const categories = {
    sarees: await prisma.category.upsert({
      where: { slug: "sarees" },
      update: {},
      create: { name: "Sarees", slug: "sarees", description: "Handloom sarees from Bengal's weaving clusters." },
    }),
    kurtis: await prisma.category.upsert({
      where: { slug: "kurtis" },
      update: {},
      create: { name: "Kurtis", slug: "kurtis", description: "Breezy kurtis for every mood." },
    }),
  };

  const ids = new Map<string, number>();
  for (const p of products) {
    const data = {
      name: p.name,
      slug: p.slug,
      productType: p.type,
      price: p.price,
      compareAtPrice: p.mrp ?? null,
      shortDescription: p.short ?? null,
      description: p.short ?? null,
      styleLabel: p.styleLabel ?? null,
      origin: p.origin ?? null,
      badge: p.badge ?? null,
      styleTip: p.styleTip ?? null,
      tags: p.tags,
      specs: p.type === "SAREE" ? sareeSpecs : [{ label: "Fit", value: "Relaxed" }],
      careInstructions: p.type === "SAREE" ? sareeCare : kurtiCare,
      ratingValue: p.rating?.[0] ?? null,
      ratingCount: p.rating?.[1] ?? null,
      categoryId: categories[p.category].id,
      visibility: "PUBLISHED" as const,
      availability: "AVAILABLE" as const,
    };
    const stock = p.stock ?? 12;
    const row = await prisma.product.upsert({
      where: { sku: p.sku },
      update: data,
      create: { ...data, sku: p.sku, stockQuantity: stock },
    });
    ids.set(p.sku, row.id);

    const publicId = `demo/${p.slug}`;
    await prisma.productImage.upsert({
      where: { cloudinaryPublicId: publicId },
      update: { imageUrl: p.image, altText: p.alt },
      create: { productId: row.id, cloudinaryPublicId: publicId, imageUrl: p.image, altText: p.alt, displayOrder: 0 },
    });
    const movements = await prisma.inventoryMovement.count({ where: { productId: row.id } });
    if (!movements) {
      await prisma.inventoryMovement.create({
        data: {
          productId: row.id,
          previousQuantity: 0,
          newQuantity: row.stockQuantity,
          changeAmount: row.stockQuantity,
          reason: "INITIAL_STOCK",
          note: "Demo data",
        },
      });
    }
  }
  console.log(`Products ready: ${products.length}`);

  for (const [slot, skus] of Object.entries(placements) as [PlacementSlot, string[]][]) {
    await prisma.$transaction([
      prisma.productPlacement.deleteMany({ where: { slot } }),
      prisma.productPlacement.createMany({
        data: skus.map((sku, position) => ({ slot, productId: ids.get(sku)!, position })),
      }),
    ]);
  }
  console.log("Hand-picked lists ready");

  for (const [position, l] of lookbook.entries()) {
    const publicId = `demo/lookbook-${position + 1}`;
    const data = {
      imageUrl: l.image,
      altText: l.alt,
      caption: l.caption,
      location: l.location,
      handle: l.handle,
      wearing: l.wearing,
      position,
    };
    await prisma.lookbookPhoto.upsert({
      where: { cloudinaryPublicId: publicId },
      update: data,
      create: { ...data, cloudinaryPublicId: publicId },
    });
  }

  for (const [position, f] of faqs.entries()) {
    const existing = await prisma.faqItem.findFirst({ where: { question: f.question }, select: { id: true } });
    if (existing) await prisma.faqItem.update({ where: { id: existing.id }, data: { ...f, position } });
    else await prisma.faqItem.create({ data: { ...f, position } });
  }

  for (const [position, s] of services.entries()) {
    const existing = await prisma.weddingService.findFirst({ where: { name: s.name }, select: { id: true } });
    if (existing) await prisma.weddingService.update({ where: { id: existing.id }, data: { ...s, position } });
    else await prisma.weddingService.create({ data: { ...s, position } });
  }
  console.log("Lookbook, FAQs and wedding services ready");

  const settings = {
    businessName: "Angika",
    tagline: "Handloom • Heritage • Malda",
    whatsappNumber: "916295351954",
    contactEmail: "care@angika.in",
    contactPhone: "+91 62953 51954",
    ownerName: "Angana Mandal",
    address: "Arabinda Park Lane 1",
    city: "Malda",
    region: "West Bengal",
    postalCode: "732101",
    openingHours: "Monday – Sunday: 11:00 AM – 9:00 PM",
    deliveryNote: "Pan-India delivery by Delhivery.",
  };
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: settings,
    create: { id: "default", ...settings },
  });
  console.log("Business details ready");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
