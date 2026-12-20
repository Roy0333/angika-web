import { z } from "zod";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((v) => v || null)
    .nullable()
    .optional();

const optionalUrl = z
  .union([z.literal(""), z.url("Enter a full URL starting with https://").max(300)])
  .transform((v) => v || null)
  .nullable()
  .optional();

/** PATCH /api/v1/admin/settings — every field optional; "" clears a value. */
export const siteSettingsSchema = z.object({
  businessName: z.string().trim().min(2, "Business name must be at least 2 characters").max(100).optional(),
  tagline: optionalText(160),
  aboutText: optionalText(5000),
  whatsappNumber: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()+-]/g, ""))
    .pipe(z.union([z.literal(""), z.string().regex(/^\d{8,15}$/, "Use country code + number, digits only")]))
    .transform((v) => v || null)
    .nullable()
    .optional(),
  contactEmail: z
    .union([z.literal(""), z.email("Enter a valid email address").max(254)])
    .transform((v) => v || null)
    .nullable()
    .optional(),
  contactPhone: optionalText(30),
  ownerName: optionalText(80),
  address: optionalText(200),
  city: optionalText(80),
  region: optionalText(80),
  postalCode: z
    .string()
    .trim()
    .pipe(z.union([z.literal(""), z.string().regex(/^\d{6}$/, "Use a 6-digit PIN code")]))
    .transform((v) => v || null)
    .nullable()
    .optional(),
  mapQuery: optionalText(300),
  openingHours: optionalText(120),
  deliveryNote: optionalText(200),
  instagramUrl: optionalUrl,
  facebookUrl: optionalUrl,
  youtubeUrl: optionalUrl,
});

export type SiteSettingsInput = z.infer<typeof siteSettingsSchema>;
