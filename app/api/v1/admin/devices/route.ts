import { noContent, ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { registerDevice, unregisterDevice } from "@/lib/admin/push";
import { registerDeviceSchema, unregisterDeviceSchema } from "@/lib/validations/device";

/**
 * POST /api/v1/admin/devices  { token, platform? }
 * Registers this admin app install's Expo push token for notifications (new contact message, low stock).
 */
export const POST = route(async (request: Request) => {
  const admin = await requireAdminToken(request);
  const input = parseOrThrow(registerDeviceSchema, await readJson(request));
  await registerDevice(admin.id, input);
  return ok({ registered: true }, { status: 201 });
});

/**
 * DELETE /api/v1/admin/devices  { token }
 * Stops notifications to this install. The app calls it before logging out.
 */
export const DELETE = route(async (request: Request) => {
  const admin = await requireAdminToken(request);
  const { token } = parseOrThrow(unregisterDeviceSchema, await readJson(request));
  await unregisterDevice(admin.id, token);
  return noContent();
});
