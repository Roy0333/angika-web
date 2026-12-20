"use server";

import { headers } from "next/headers";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { z } from "zod";
import { signIn, signOut, unstable_update } from "@/lib/auth";
import { assertCustomer, UnauthorizedError } from "@/lib/auth/guards";
import { issueOtp } from "@/lib/auth/otp";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { otpCodeSchema, otpTargetSchema, profileSchema } from "@/lib/validations/auth";
import type { ActionResult } from "@/types/customer";

/**
 * Customer account Server Actions (SOP §7.1): passwordless sign-up/login with a one-time code sent to an email
 * or phone, logout and profile. Messages never reveal whether an account exists.
 */

const RATE_LIMITED = "Too many attempts. Please wait a few minutes and try again.";
const WRONG_CODE = "That code is wrong or has expired. Check it, or request a new one.";

/** Only same-site relative paths are allowed as post-login destinations. */
function safeCallback(value: unknown) {
  const url = typeof value === "string" ? value : "";
  return url.startsWith("/") && !url.startsWith("//") && !url.startsWith("/\\") ? url : "/";
}

/** Step 1: send a code. Returns the normalised contact so step 2 verifies exactly what was sent. */
export async function requestOtp(input: {
  method: "email" | "phone";
  contact: string;
}): Promise<ActionResult<{ identifier: string; resendInSeconds: number }>> {
  const parsed = otpTargetSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Check what you entered" };

  const identifier = parsed.data.contact;
  const ip = clientIp(await headers());
  const [byIp, byTarget] = await Promise.all([
    rateLimit(`otp-send:ip:${ip}`, 10, 15 * 60),
    rateLimit(`otp-send:to:${identifier}`, 5, 60 * 60),
  ]);
  if (!byIp.allowed || !byTarget.allowed) return { ok: false, error: RATE_LIMITED };

  try {
    const result = await issueOtp(parsed.data.method === "email" ? "EMAIL" : "SMS", identifier);
    if (!result.ok) {
      return { ok: true, data: { identifier, resendInSeconds: result.retryAfterSeconds } };
    }
  } catch (error) {
    console.error("[otp] send failed", error);
    return { ok: false, error: "We couldn't send the code right now. Please try again in a minute." };
  }
  return { ok: true, data: { identifier, resendInSeconds: 30 } };
}

const verifyInput = z.object({
  identifier: z.string().min(3).max(254),
  code: otpCodeSchema,
  callbackUrl: z.string().max(500).optional(),
  /** Product IDs from the browser wishlist, merged into the account after login (SOP §8.2). */
  guestWishlist: z.array(z.number().int().positive()).max(50).default([]),
});

/** Step 2: check the code, sign in (creating the account on first login), merge the guest wishlist, redirect. */
export async function verifyOtp(input: z.input<typeof verifyInput>): Promise<ActionResult> {
  const parsed = verifyInput.safeParse(input);
  if (!parsed.success) return { ok: false, error: WRONG_CODE };

  const ip = clientIp(await headers());
  const limit = await rateLimit(`otp-verify:ip:${ip}`, 30, 15 * 60);
  if (!limit.allowed) return { ok: false, error: RATE_LIMITED };

  const { identifier, code, guestWishlist, callbackUrl } = parsed.data;
  try {
    await signIn("otp", { identifier, code, redirect: false });
  } catch (error) {
    if (error instanceof AuthError) return { ok: false, error: WRONG_CODE };
    throw error;
  }

  if (guestWishlist.length) {
    const customer = await prisma.customer.findFirst({
      where: { OR: [{ email: identifier }, { phone: identifier }] },
      select: { id: true },
    });
    const products = await prisma.product.findMany({
      where: { id: { in: guestWishlist }, visibility: "PUBLISHED" },
      select: { id: true },
    });
    if (customer && products.length) {
      await prisma.wishlistItem.createMany({
        data: products.map((p) => ({ customerId: customer.id, productId: p.id })),
        skipDuplicates: true,
      });
    }
  }

  redirect(safeCallback(callbackUrl));
}

export async function logout() {
  await signOut({ redirectTo: "/" });
}

/** Updates the signed-in customer's display name. */
export async function updateProfile(_prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  try {
    const customer = await assertCustomer();
    const parsed = profileSchema.safeParse({ name: formData.get("name") });
    if (!parsed.success) {
      return {
        ok: false,
        error: "Please fix the highlighted fields.",
        fieldErrors: { name: parsed.error.issues.map((i) => i.message) },
      };
    }
    await prisma.customer.update({ where: { id: customer.id }, data: { name: parsed.data.name } });
    await unstable_update({ user: { name: parsed.data.name } });
    refresh();
    return { ok: true, message: "Profile updated" };
  } catch (error) {
    if (error instanceof UnauthorizedError) return { ok: false, error: error.message };
    throw error;
  }
}
