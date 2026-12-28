import { z } from "zod";

/** Expo push token, e.g. "ExponentPushToken[xxxxxxxxxxxxxxxxxxxxxx]". */
const expoPushToken = z
  .string()
  .trim()
  .regex(/^Expo(nent)?PushToken\[[A-Za-z0-9_-]+\]$/, "Not an Expo push token");

/** POST /api/v1/admin/devices — register this app install for notifications. */
export const registerDeviceSchema = z.object({
  token: expoPushToken,
  platform: z.enum(["android", "ios"]).optional(),
});

/** DELETE /api/v1/admin/devices — stop notifications to this install (on logout). */
export const unregisterDeviceSchema = z.object({ token: expoPushToken });

export type RegisterDeviceInput = z.infer<typeof registerDeviceSchema>;
