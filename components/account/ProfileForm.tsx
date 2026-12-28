"use client";

import { startTransition, useActionState } from "react";
import { updateProfile } from "@/lib/actions/auth";

const field =
  "w-full rounded-md border border-transparent bg-blush-100 px-4 py-3 type-body leading-normal text-ink outline-none transition-[background-color,border-color,box-shadow] duration-200 placeholder:text-cocoa-500/80 hover:border-blush-300 focus:border-dusty-rose/60 focus:bg-white focus:ring-4 focus:ring-blush-200";
const readOnlyField = `${field} cursor-not-allowed text-cocoa-700 hover:border-transparent focus:bg-blush-100`;

type ProfileFormProps = {
  name: string | null;
  email: string | null;
  phone: string | null;
  memberSince: string | null;
};

/**
 * Personal details form on /account. Only the name can be changed (updateProfile Server Action); the email or
 * phone used to log in is shown read-only (SOP §7.1).
 */
export function ProfileForm({ name, email, phone, memberSince }: ProfileFormProps) {
  const [state, formAction, pending] = useActionState(updateProfile, undefined);
  const nameError = state && !state.ok ? state.fieldErrors?.name?.[0] : undefined;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => formAction(data));
      }}
      noValidate
      className="mt-6 grid gap-5 sm:grid-cols-2"
    >
      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor="profile-name" className="text-small leading-4 font-semibold text-ink">
          Full name
        </label>
        <input
          id="profile-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          maxLength={100}
          defaultValue={name ?? ""}
          placeholder="Your name"
          aria-invalid={nameError ? true : undefined}
          aria-describedby={nameError ? "profile-name-error" : undefined}
          className={field}
        />
        {nameError && (
          <p id="profile-name-error" role="alert" className="type-small text-crimson">
            {nameError}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="profile-email" className="text-small leading-4 font-semibold text-ink">
          Email address
        </label>
        <input
          id="profile-email"
          type="email"
          readOnly
          value={email ?? ""}
          placeholder="Not added"
          className={readOnlyField}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="profile-phone" className="text-small leading-4 font-semibold text-ink">
          Phone number
        </label>
        <input
          id="profile-phone"
          type="tel"
          readOnly
          value={phone ? `+91 ${phone.replace(/^\+?91/, "")}` : ""}
          placeholder="Not added"
          className={readOnlyField}
        />
      </div>
      <p className="type-small text-cocoa-500 sm:col-span-2">
        You log in with your email or phone number, so they can&apos;t be changed here.
      </p>
      <div className="flex flex-wrap items-center gap-3 pt-2 sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="btn rounded-md bg-maroon px-6 py-3 text-white hover:bg-ink disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save changes"}
        </button>
        {state?.ok && (
          <p role="status" className="type-small font-semibold text-[#11633a]">
            {state.message}
          </p>
        )}
        {state && !state.ok && !nameError && (
          <p role="alert" className="type-small font-semibold text-crimson">
            {state.error}
          </p>
        )}
        {memberSince && <p className="ml-auto type-small text-cocoa-500">Member since {memberSince}</p>}
      </div>
    </form>
  );
}
