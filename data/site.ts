/**
 * Business details used for SEO (metadata, sitemap) and the store layout.
 * Change them here once and every place that shows them updates.
 * Replace the placeholder values with the real business details before launch.
 */

// The live domain. Set NEXT_PUBLIC_SITE_URL in the deployment environment
// (e.g. https://www.example.com) so canonical, Open Graph and sitemap URLs are correct.
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const site = {
  url: siteUrl,
  name: "Angika",
  title: "Angika | Product Catalogue",
  description: "Browse our product catalogue, check availability and enquire directly on WhatsApp.",
  keywords: ["product catalogue", "shop", "products", "WhatsApp enquiry"],
  locale: "en_IN",
  currency: "INR",
  email: "care@angika.in",
  phone: { display: "+91 62953 51954", href: "+916295351954" },
  // WhatsApp number for enquiry buttons until the admin-set number (lib/db/settings) is wired in.
  // Number from the design; replace with the real business number.
  whatsapp: "+91 62953 51954",
  owner: "Angana Mandal",
  address: {
    street: "Arabinda Park Lane 1",
    city: "Malda",
    region: "West Bengal",
    postalCode: "732101",
    country: "IN",
  },
  openingHours: "Monday – Sunday: 11:00 AM – 9:00 PM",
  deliveryNote: "Pan-India delivery by Delhivery.",
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
  // Browser theme colour (mobile address bar): Angika maroon from the design.
  colors: { primary: "#43151f" },
} as const;
