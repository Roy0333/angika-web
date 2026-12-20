import { z } from "zod";

const emailSchema = z.string().trim().toLowerCase().max(254).pipe(z.email("Enter a valid email address"));

/**
 * Indian mobile number in any common format ("62953 51954", "+91 6295351954", "096295351954"), normalised to
 * E.164 (+916295351954). Only Indian mobile numbers are accepted for now.
 */
export const phoneSchema = z
  .string()
  .trim()
  .max(20)
  .transform((v) => v.replace(/\D/g, "").replace(/^(?:91|0)(?=[6-9]\d{9}$)/, ""))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number"))
  .transform((v) => `+91${v}`);

/** Where a one-time code is sent (SOP §7.1): an email address or a phone number. */
export const otpTargetSchema = z.discriminatedUnion("method", [
  z.object({ method: z.literal("email"), contact: emailSchema }),
  z.object({ method: z.literal("phone"), contact: phoneSchema }),
]);

export const otpCodeSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, "Enter the 6-digit code");

/** Credentials passed to the Auth.js "otp" provider. */
export const otpVerifySchema = z.object({
  identifier: z.string().min(3).max(254),
  code: otpCodeSchema,
});

/** Customer profile update. Name is optional at sign-up and can be added here. */
export const profileSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
});

/** POST /api/v1/admin/auth/login — admins still sign in with email and password (SOP §7.2). */
export const adminLoginSchema = z.object({
  email: emailSchema,
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
  /** Shown in the admin's device list, e.g. "Pixel 8". */
  deviceName: z.string().trim().max(100).optional(),
});

/** POST /api/v1/admin/auth/refresh and /logout */
export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(32).max(256),
});

export type OtpTarget = z.infer<typeof otpTargetSchema>;
