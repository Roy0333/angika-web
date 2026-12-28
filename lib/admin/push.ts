import "server-only";
import { prisma } from "@/lib/prisma";
import type { AdminNotificationData } from "@/types/api";
import type { RegisterDeviceInput } from "@/lib/validations/device";

/**
 * Push notifications to the admin app through the Expo Push API (https://docs.expo.dev/push-notifications/).
 * Expo forwards them to Firebase Cloud Messaging, so the Android app needs a Firebase project (see the admin
 * app README). EXPO_ACCESS_TOKEN is optional and only needed if "enhanced push security" is on in Expo.
 * Sending never throws: a failed notification must not break the request that triggered it.
 */

const EXPO_PUSH_URL = "https://exp.host/--/api/v2/push/send";
const BATCH_SIZE = 100;

/** Saves (or moves) a push token to the signed-in admin. One token = one app install. */
export async function registerDevice(adminId: string, input: RegisterDeviceInput) {
  await prisma.adminPushToken.upsert({
    where: { token: input.token },
    create: { adminId, token: input.token, platform: input.platform },
    update: { adminId, platform: input.platform, lastSeenAt: new Date() },
  });
}

/** Removes a push token, but only if it belongs to this admin. */
export async function unregisterDevice(adminId: string, token: string) {
  await prisma.adminPushToken.deleteMany({ where: { adminId, token } });
}

type ExpoTicket = { status: "ok" | "error"; message?: string; details?: { error?: string } };

/** Sends one notification to every active admin's registered devices. */
export async function notifyAdmins(notification: { title: string; body: string; data: AdminNotificationData }) {
  try {
    const tokens = await prisma.adminPushToken.findMany({
      where: { admin: { isActive: true } },
      select: { token: true },
    });
    if (tokens.length === 0) return;

    const headers: Record<string, string> = {
      Accept: "application/json",
      "Content-Type": "application/json",
    };
    if (process.env.EXPO_ACCESS_TOKEN) headers.Authorization = `Bearer ${process.env.EXPO_ACCESS_TOKEN}`;

    const stale: string[] = [];
    for (let i = 0; i < tokens.length; i += BATCH_SIZE) {
      const batch = tokens.slice(i, i + BATCH_SIZE).map((t) => t.token);
      const response = await fetch(EXPO_PUSH_URL, {
        method: "POST",
        headers,
        body: JSON.stringify(
          batch.map((to) => ({
            to,
            title: notification.title,
            body: notification.body,
            data: notification.data,
            sound: "default",
            priority: "high",
            channelId: "alerts",
          })),
        ),
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) {
        console.error("[push] Expo responded", response.status, await response.text().catch(() => ""));
        continue;
      }
      const { data } = (await response.json()) as { data?: ExpoTicket[] };
      data?.forEach((ticket, index) => {
        if (ticket.status === "error" && ticket.details?.error === "DeviceNotRegistered") stale.push(batch[index]);
        else if (ticket.status === "error") console.error("[push] ticket error", ticket.message);
      });
    }
    if (stale.length) await prisma.adminPushToken.deleteMany({ where: { token: { in: stale } } });
  } catch (error) {
    console.error("[push] send failed", error);
  }
}
