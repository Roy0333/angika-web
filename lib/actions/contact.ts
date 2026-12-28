"use server";

import { headers } from "next/headers";
import { after } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { notifyAdmins } from "@/lib/admin/push";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { CONTACT_SUBJECTS } from "@/lib/validations/contact";
import type { ActionResult } from "@/types/customer";

/** Contact page form (SOP §8.7): stores the message for the admin app. No login needed. */

const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().toLowerCase().max(254).pipe(z.email("Enter a valid email address")),
  phone: z
    .string()
    .trim()
    .max(20)
    .transform((v) => v.replace(/[^\d+]/g, ""))
    .pipe(z.union([z.literal(""), z.string().regex(/^\+?\d{10,13}$/, "Enter a valid phone number")]))
    .transform((v) => v || null),
  subject: z.enum(CONTACT_SUBJECTS, { message: "Choose a topic" }),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(3000),
  whatsappOptIn: z.boolean(),
  /** Honeypot: real visitors never fill this hidden field. */
  website: z.string().max(0).optional(),
});

export async function sendContactMessage(_prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    phone: formData.get("phone") ?? "",
    subject: formData.get("subject") ?? "",
    message: formData.get("message") ?? "",
    whatsappOptIn: formData.get("whatsappOptIn") === "on",
    website: formData.get("website") ?? "",
  });
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) (fieldErrors[String(issue.path[0])] ??= []).push(issue.message);
    return { ok: false, error: "Please fix the highlighted fields.", fieldErrors };
  }

  const limit = await rateLimit(`contact:ip:${clientIp(await headers())}`, 5, 60 * 60);
  if (!limit.allowed) return { ok: false, error: "You've sent several messages already. Please try again later." };

  const { name, email, phone, subject, message, whatsappOptIn } = parsed.data;
  const saved = await prisma.contactMessage.create({
    data: { name, email, phone, subject, message, whatsappOptIn },
    select: { id: true },
  });
  // Push to the admin app after the response is sent, so the visitor never waits for it.
  after(() =>
    notifyAdmins({
      title: `New message from ${name}`,
      body: `${subject}: ${message.length > 120 ? `${message.slice(0, 117)}…` : message}`,
      data: { type: "contact_message", messageId: saved.id },
    }),
  );
  return { ok: true, message: "Thank you! We usually reply within one working day." };
}
