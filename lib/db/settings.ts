import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { site } from "@/data/site";
import type { SiteSettings } from "@/lib/generated/prisma/client";
import type { SiteSettingsData } from "@/types/api";

/** Business details edited from the admin app (SOP §6.1). Admin handlers call revalidateTag(SETTINGS_TAG, "max"). */
export const SETTINGS_TAG = "site-settings";
export const SETTINGS_ID = "default";

/** Values used until an admin saves settings, taken from data/site.ts. */
export function defaultSiteSettings(): SiteSettingsData {
  return {
    businessName: site.name,
    tagline: null,
    aboutText: null,
    whatsappNumber: site.whatsapp.replace(/\D/g, ""),
    contactEmail: site.email,
    contactPhone: site.phone.display,
    ownerName: site.owner,
    address: site.address.street,
    city: site.address.city,
    region: site.address.region,
    postalCode: site.address.postalCode,
    mapQuery: null,
    openingHours: site.openingHours,
    deliveryNote: site.deliveryNote,
    instagramUrl: site.social.instagram || null,
    facebookUrl: site.social.facebook || null,
    youtubeUrl: site.social.youtube || null,
    updatedAt: null,
  };
}

export function toSiteSettingsData(row: SiteSettings | null): SiteSettingsData {
  if (!row) return defaultSiteSettings();
  return {
    businessName: row.businessName,
    tagline: row.tagline,
    aboutText: row.aboutText,
    whatsappNumber: row.whatsappNumber,
    contactEmail: row.contactEmail,
    contactPhone: row.contactPhone,
    ownerName: row.ownerName,
    address: row.address,
    city: row.city,
    region: row.region,
    postalCode: row.postalCode,
    mapQuery: row.mapQuery,
    openingHours: row.openingHours,
    deliveryNote: row.deliveryNote,
    instagramUrl: row.instagramUrl,
    facebookUrl: row.facebookUrl,
    youtubeUrl: row.youtubeUrl,
    updatedAt: row.updatedAt.toISOString(),
  };
}

/** Public, cached read for the storefront (about, contact, footer, WhatsApp number). */
export async function getSiteSettings(): Promise<SiteSettingsData> {
  "use cache";
  cacheTag(SETTINGS_TAG);
  cacheLife("hours");

  const row = await prisma.siteSettings.findUnique({ where: { id: SETTINGS_ID } });
  return toSiteSettingsData(row);
}

/** One-line postal address, e.g. "Arabinda Park Lane 1, Malda, West Bengal 732101, India". */
export function formatAddress(s: SiteSettingsData) {
  const cityLine = [s.city, [s.region, s.postalCode].filter(Boolean).join(" ")].filter(Boolean).join(", ");
  return [s.address, cityLine, "India"].filter(Boolean).join(", ");
}

/** Text for the map embed and "Get directions" links. */
export function mapQuery(s: SiteSettingsData) {
  return s.mapQuery || formatAddress(s);
}

/** WhatsApp number for orders: admin setting first, then the WHATSAPP_NUMBER env fallback (SOP §12). */
export async function getWhatsAppNumber() {
  const settings = await getSiteSettings();
  return settings.whatsappNumber || process.env.WHATSAPP_NUMBER || "";
}
