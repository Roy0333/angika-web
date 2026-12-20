import { ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { readSettings, saveSettings } from "@/lib/admin/settings";
import { siteSettingsSchema } from "@/lib/validations/settings";

/** GET /api/v1/admin/settings — business details shown on the website. */
export const GET = route(async (request: Request) => {
  await requireAdminToken(request);
  return ok(await readSettings());
});

/** PATCH /api/v1/admin/settings — partial update; "" clears an optional field. */
export const PATCH = route(async (request: Request) => {
  await requireAdminToken(request);
  const input = parseOrThrow(siteSettingsSchema, await readJson(request));
  return ok(await saveSettings(input));
});
