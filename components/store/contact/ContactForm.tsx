"use client";

import Image from "next/image";
import { startTransition, useActionState } from "react";
import { sendContactMessage } from "@/lib/actions/contact";
import { CONTACT_SUBJECTS } from "@/lib/validations/contact";

/**
 * "Send a Message" form card from Figma "ANGIKA - Contact Us" → Section 2 → Left Column (node 615:3768).
 * Sends with the sendContactMessage Server Action (stored for the admin app, rate-limited, with a hidden
 * honeypot field). Field errors show under each field; the form clears after a successful send.
 */

/* Shared look for every text field: soft blush fill that turns white with a rose ring on focus. */
const field =
  "w-full rounded-md border border-transparent bg-blush-100 px-4 py-3.5 type-body leading-normal text-ink outline-none transition-[background-color,border-color,box-shadow] duration-200 placeholder:text-cocoa-500/80 hover:border-blush-300 focus:border-dusty-rose/60 focus:bg-white focus:ring-4 focus:ring-blush-200";

const label = "text-small leading-4 font-semibold text-ink";

function FieldError({ id, messages }: { id: string; messages?: string[] }) {
  if (!messages?.length) return null;
  return (
    <p id={id} role="alert" className="type-small text-crimson">
      {messages[0]}
    </p>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, undefined);
  const errors = state && !state.ok ? state.fieldErrors : undefined;
  const invalid = (name: string) => (errors?.[name]?.length ? true : undefined);

  return (
    <div className="relative overflow-hidden rounded-xl bg-white p-6 shadow-[0_12px_32px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70 sm:p-10">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-maroon via-coral to-sand-100" />

      <div className="flex items-center justify-between gap-4 border-b border-dashed border-blush-300 pb-6">
        <div className="flex flex-col gap-2">
          <p className="type-label text-khaki-700">Studio dispatch</p>
          <h2 className="font-display text-[22px] leading-[30px] font-semibold text-ink sm:text-[26px] sm:leading-8">
            Send a Message
          </h2>
          <p className="type-small text-cocoa-700">We usually reply within one working day.</p>
        </div>
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-blush-100 ring-1 ring-blush-200">
          <Image src="/icons/contact/pen.svg" alt="" width={24} height={24} />
        </span>
      </div>

      <form
        // A new key after success resets the fields.
        key={state?.ok ? "sent" : "form"}
        // Submitted by hand (not action=) so React doesn't clear what was typed when a field has an error.
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          startTransition(() => formAction(data));
        }}
        noValidate
        className="mt-7 flex flex-col gap-6"
      >
        {/* Honeypot: hidden from people, bots fill it in. */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="contact-name" className={label}>
              Full Name{" "}
              <span aria-hidden className="text-crimson">
                *
              </span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your Name"
              aria-invalid={invalid("name")}
              aria-describedby="contact-name-error"
              className={field}
            />
            <FieldError id="contact-name-error" messages={errors?.name} />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="contact-email" className={label}>
              Email Address{" "}
              <span aria-hidden className="text-crimson">
                *
              </span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={invalid("email")}
              aria-describedby="contact-email-error"
              className={field}
            />
            <FieldError id="contact-email-error" messages={errors?.email} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="contact-phone" className={label}>
              Phone Number <span className="font-normal text-cocoa-500">(optional)</span>
            </label>
            <div className="flex rounded-md transition-shadow duration-200 focus-within:ring-4 focus-within:ring-blush-200">
              <span className="flex items-center rounded-l-md border-r border-sand-200/70 bg-sand-100 px-3.5 type-price text-ink">
                +91
              </span>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="98300 00000"
                aria-invalid={invalid("phone")}
                aria-describedby="contact-phone-error"
                className="min-w-0 flex-1 rounded-r-md border border-transparent bg-blush-100 px-4 py-3.5 type-body leading-normal text-ink outline-none transition-[background-color,border-color] duration-200 placeholder:text-cocoa-500/80 hover:border-blush-300 focus:border-dusty-rose/60 focus:bg-white"
              />
            </div>
            <FieldError id="contact-phone-error" messages={errors?.phone} />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="contact-subject" className={label}>
              Subject{" "}
              <span aria-hidden className="text-crimson">
                *
              </span>
            </label>
            <div className="relative">
              <select
                id="contact-subject"
                name="subject"
                required
                defaultValue=""
                aria-invalid={invalid("subject")}
                aria-describedby="contact-subject-error"
                className={`${field} cursor-pointer appearance-none pr-11`}
              >
                <option value="" disabled>
                  Select an inquiry topic
                </option>
                {CONTACT_SUBJECTS.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
              <Image
                src="/icons/contact/chevron-down.svg"
                alt=""
                width={20}
                height={20}
                className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2"
              />
            </div>
            <FieldError id="contact-subject-error" messages={errors?.subject} />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contact-message" className={label}>
            Message{" "}
            <span aria-hidden className="text-crimson">
              *
            </span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            placeholder="Tell us what's on your mind..."
            aria-invalid={invalid("message")}
            aria-describedby="contact-message-error"
            className={`${field} min-h-32 resize-y leading-6`}
          />
          <FieldError id="contact-message-error" messages={errors?.message} />
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-md bg-sand-100/40 p-3.5 type-small text-cocoa-700 transition-colors hover:bg-sand-100/70">
          <input type="checkbox" name="whatsappOptIn" className="mt-0.5 size-4 shrink-0 cursor-pointer accent-maroon" />
          <span>
            Send me secret discounts, festive lookbooks &amp; saree alerts on WhatsApp{" "}
            <span className="text-gold">✦</span>
          </span>
        </label>

        <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={pending}
            className="group btn gap-3 disabled:pointer-events-none disabled:opacity-60 rounded-md bg-maroon px-8 py-3.5 text-white shadow-[0_8px_20px_-6px_rgb(67_21_31/0.45)] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-ink hover:shadow-[0_12px_24px_-8px_rgb(39_2_11/0.55)] active:translate-y-0"
          >
            {pending ? "Sending…" : "Send message"}
            <Image
              src="/icons/contact/arrow-right.svg"
              alt=""
              width={12}
              height={12}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </button>
          <p className="type-small text-cocoa-500">
            <span aria-hidden className="text-crimson">
              *
            </span>{" "}
            Required fields
          </p>
        </div>

        {state?.ok && (
          <p role="status" className="rounded-md bg-[#e3f6ea] px-4 py-3 type-small font-semibold text-[#11633a]">
            {state.message}
          </p>
        )}
        {state && !state.ok && (
          <p role="alert" className="rounded-md bg-blush-100 px-4 py-3 type-small font-semibold text-crimson">
            {state.error}
          </p>
        )}
      </form>
    </div>
  );
}
