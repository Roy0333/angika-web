import "server-only";
import { prisma } from "@/lib/prisma";
import { SETTINGS_ID, defaultSiteSettings, toSiteSettingsData } from "@/lib/db/settings";
import { revalidateSettings } from "@/lib/admin/revalidate";
import type { SiteSettingsInput } from "@/lib/validations/settings";

/** Business details for the admin app (SOP §6.1). Uncached read so admins always see the saved values. */
export async function readSettings() {
  return toSiteSettingsData(await prisma.siteSettings.findUnique({ where: { id: SETTINGS_ID } }));
}

/** Partial update. Creates the single settings row on first save, seeded from data/site.ts defaults. */
export async function saveSettings(input: SiteSettingsInput) {
  const defaults = { ...defaultSiteSettings(), updatedAt: undefined };
  const row = await prisma.siteSettings.upsert({
    where: { id: SETTINGS_ID },
    update: input,
    create: { ...defaults, ...input, id: SETTINGS_ID },
  });
  revalidateSettings();
  return toSiteSettingsData(row);
}
