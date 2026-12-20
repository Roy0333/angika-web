import "server-only";
import { prisma } from "@/lib/prisma";

/**
 * Fixed-window rate limiter stored in PostgreSQL, so limits hold across serverless instances.
 * One atomic upsert per check: a new or expired window restarts at 1, otherwise the count increments.
 * Times are UTC because Prisma stores DateTime as "timestamp without time zone" in UTC.
 */
export async function rateLimit(key: string, limit: number, windowSeconds: number) {
  const rows = await prisma.$queryRaw<{ count: number; resetAt: Date }[]>`
    INSERT INTO "RateLimitBucket" ("key", "count", "resetAt")
    VALUES (${key}, 1, (now() AT TIME ZONE 'UTC') + make_interval(secs => ${windowSeconds}::double precision))
    ON CONFLICT ("key") DO UPDATE SET
      "count"   = CASE WHEN "RateLimitBucket"."resetAt" <= (now() AT TIME ZONE 'UTC') THEN 1 ELSE "RateLimitBucket"."count" + 1 END,
      "resetAt" = CASE WHEN "RateLimitBucket"."resetAt" <= (now() AT TIME ZONE 'UTC')
                       THEN (now() AT TIME ZONE 'UTC') + make_interval(secs => ${windowSeconds}::double precision)
                       ELSE "RateLimitBucket"."resetAt" END
    RETURNING "count", "resetAt"`;

  const row = rows[0];
  const retryAfterSeconds = Math.max(1, Math.ceil((row.resetAt.getTime() - Date.now()) / 1000));
  return { allowed: row.count <= limit, retryAfterSeconds };
}

/** Clears a key, e.g. after a successful login. */
export async function resetRateLimit(key: string) {
  await prisma.rateLimitBucket.deleteMany({ where: { key } });
}

/** Best-effort client IP from proxy headers (Vercel sets x-forwarded-for). */
export function clientIp(headers: Headers) {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
}
