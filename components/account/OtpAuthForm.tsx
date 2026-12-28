"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition, type ClipboardEvent, type KeyboardEvent } from "react";
import { requestOtp, verifyOtp } from "@/lib/actions/auth";
import { readGuestWishlistIds } from "@/hooks/useWishlist";

type OtpAuthFormProps = {
  /** "login" and "register" share one flow (SOP §7.1); only the wording and the cross-link differ. */
  mode: "login" | "register";
  /** Where to go after logging in (a same-site path; checked again on the server). */
  callbackUrl?: string;
  /** Prefilled email, e.g. from the Bou Club form on the home page. */
  initialEmail?: string;
};

type Method = "email" | "phone";

const CODE_LENGTH = 6;
const RESEND_SECONDS = 30;

/**
 * Passwordless sign-up / login form (SOP §7.1): choose email or phone, enter it, then enter the 6-digit code.
 * "Send code" calls requestOtp (rate-limited; never says whether an account exists); "Verify" calls verifyOtp,
 * which signs in (creating the account on first login), merges the wishlist saved on this device and redirects.
 */
export function OtpAuthForm({ mode, callbackUrl, initialEmail }: OtpAuthFormProps) {
  const [method, setMethod] = useState<Method>(initialEmail ? "email" : "phone");
  const [step, setStep] = useState<"contact" | "code">("contact");
  const [contact, setContact] = useState(initialEmail ?? "");
  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [secondsLeft, setSecondsLeft] = useState(0);
  const codeRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Resend countdown.
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  const sendCode = () => {
    setError(null);
    startTransition(async () => {
      const result = await requestOtp({ method, contact: contact.trim() });
      if (!result.ok || !result.data) {
        setError(result.ok ? "Something went wrong. Please try again." : result.error);
        return;
      }
      setIdentifier(result.data.identifier);
      setStep("code");
      setCode(Array(CODE_LENGTH).fill(""));
      setSecondsLeft(result.data.resendInSeconds || RESEND_SECONDS);
      window.setTimeout(() => codeRefs.current[0]?.focus(), 50);
    });
  };

  const verify = () => {
    setError(null);
    startTransition(async () => {
      // On success the action redirects, so this only returns on failure.
      const result = await verifyOtp({
        identifier,
        code: code.join(""),
        callbackUrl,
        guestWishlist: readGuestWishlistIds(),
      });
      if (result && !result.ok) {
        setError(result.error);
        setCode(Array(CODE_LENGTH).fill(""));
        codeRefs.current[0]?.focus();
      }
    });
  };

  const setDigit = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    setCode((prev) => prev.map((d, i) => (i === index ? digit : d)));
    if (digit && index < CODE_LENGTH - 1) codeRefs.current[index + 1]?.focus();
  };

  const onCodeKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && !code[index] && index > 0) codeRefs.current[index - 1]?.focus();
    if (event.key === "ArrowLeft" && index > 0) codeRefs.current[index - 1]?.focus();
    if (event.key === "ArrowRight" && index < CODE_LENGTH - 1) codeRefs.current[index + 1]?.focus();
  };

  // Pasting the whole code fills every box.
  const onCodePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const digits = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, CODE_LENGTH);
    if (!digits) return;
    event.preventDefault();
    setCode(Array.from({ length: CODE_LENGTH }, (_, i) => digits[i] ?? ""));
    codeRefs.current[Math.min(digits.length, CODE_LENGTH - 1)]?.focus();
  };

  const isRegister = mode === "register";
  const shownContact = method === "phone" ? `+91 ${contact}` : contact;
  const tab = (active: boolean) =>
    `flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-small leading-4 font-semibold transition-colors ${
      active ? "bg-white text-ink shadow-sm ring-1 ring-blush-200" : "text-cocoa-500 hover:text-ink"
    }`;
  const field =
    "w-full rounded-xl bg-blush-50 px-4 py-3.5 type-body text-ink ring-1 ring-blush-200 transition-[box-shadow,background-color] placeholder:text-cocoa-500/70 focus:bg-white focus:ring-2 focus:ring-dusty-rose focus:outline-none";

  const crossLink = (path: string) =>
    callbackUrl && callbackUrl !== "/" ? `${path}?callbackUrl=${encodeURIComponent(callbackUrl)}` : path;

  return (
    <div className="flex flex-col gap-6">
      {error && (
        <p role="alert" className="rounded-xl bg-blush-100 px-4 py-3 type-small font-semibold text-crimson">
          {error}
        </p>
      )}
      {step === "contact" ? (
        <form
          className="flex flex-col gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            sendCode();
          }}
        >
          <div role="tablist" aria-label="Continue with" className="flex gap-1 rounded-xl bg-blush-100 p-1">
            <button
              type="button"
              role="tab"
              aria-selected={method === "phone"}
              onClick={() => {
                setMethod("phone");
                setContact("");
                setError(null);
              }}
              className={tab(method === "phone")}
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="size-4"
              >
                <rect x="7" y="3" width="10" height="18" rx="2" />
                <path d="M11 18h2" strokeLinecap="round" />
              </svg>
              Phone
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={method === "email"}
              onClick={() => {
                setMethod("email");
                setContact("");
                setError(null);
              }}
              className={tab(method === "email")}
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="size-4"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" strokeLinejoin="round" />
              </svg>
              Email
            </button>
          </div>

          {method === "phone" ? (
            <label className="flex flex-col gap-2">
              <span className="type-small font-semibold text-ink">Mobile number</span>
              <span className="flex overflow-hidden rounded-xl bg-blush-50 ring-1 ring-blush-200 transition-shadow focus-within:bg-white focus-within:ring-2 focus-within:ring-dusty-rose">
                <span className="flex items-center border-r border-blush-200 px-4 type-body font-semibold text-cocoa-700">
                  +91
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  required
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  value={contact}
                  onChange={(event) => setContact(event.target.value.replace(/\D/g, ""))}
                  placeholder="10-digit mobile number"
                  className="min-w-0 flex-1 bg-transparent px-4 py-3.5 type-body text-ink placeholder:text-cocoa-500/70 focus:outline-none"
                />
              </span>
            </label>
          ) : (
            <label className="flex flex-col gap-2">
              <span className="type-small font-semibold text-ink">Email address</span>
              <input
                type="email"
                autoComplete="email"
                required
                value={contact}
                onChange={(event) => setContact(event.target.value)}
                placeholder="you@example.com"
                className={field}
              />
            </label>
          )}

          <button
            type="submit"
            disabled={pending}
            className="btn-solid flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base disabled:pointer-events-none disabled:opacity-60"
          >
            {pending ? "Sending…" : "Send code"}
            <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className="text-center type-small text-cocoa-500">
            {method === "phone" ? "We'll text you a 6-digit code." : "We'll email you a 6-digit code."} No password
            needed{isRegister ? ", and nothing else to fill in." : "."}
          </p>
        </form>
      ) : (
        <form
          className="flex flex-col gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            verify();
          }}
        >
          <div className="flex flex-col gap-1">
            <p className="type-small text-cocoa-700">
              Enter the 6-digit code sent to <strong className="font-semibold text-ink">{shownContact}</strong>
            </p>
            <button
              type="button"
              onClick={() => {
                setStep("contact");
                setError(null);
              }}
              className="self-start text-small leading-4 font-semibold text-maroon underline-offset-2 hover:underline"
            >
              Change {method === "phone" ? "number" : "email"}
            </button>
          </div>

          <fieldset className="flex flex-col gap-2">
            <legend className="sr-only">One-time code</legend>
            <div className="flex justify-between gap-2">
              {code.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => {
                    codeRefs.current[i] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={i === 0 ? "one-time-code" : "off"}
                  maxLength={1}
                  aria-label={`Digit ${i + 1}`}
                  value={digit}
                  onChange={(event) => setDigit(i, event.target.value)}
                  onKeyDown={(event) => onCodeKeyDown(i, event)}
                  onPaste={onCodePaste}
                  className={`aspect-square w-full max-w-14 min-w-0 rounded-xl text-center font-display text-2xl font-bold text-ink ring-1 transition-[box-shadow,background-color] focus:bg-white focus:ring-2 focus:ring-dusty-rose focus:outline-none ${
                    digit ? "bg-white ring-maroon/40" : "bg-blush-50 ring-blush-200"
                  }`}
                />
              ))}
            </div>
          </fieldset>

          <button
            type="submit"
            disabled={pending || code.some((d) => !d)}
            className="btn-solid w-full rounded-xl px-6 py-4 text-base disabled:pointer-events-none disabled:opacity-50"
          >
            {pending ? "Checking…" : isRegister ? "Verify & create account" : "Verify & log in"}
          </button>

          <p className="text-center type-small text-cocoa-500" aria-live="polite">
            {secondsLeft > 0 ? (
              <>Resend code in 0:{String(secondsLeft).padStart(2, "0")}</>
            ) : (
              <>
                Didn&apos;t get it?{" "}
                <button
                  type="button"
                  onClick={sendCode}
                  disabled={pending}
                  className="font-semibold text-maroon underline-offset-2 hover:underline"
                >
                  Resend code
                </button>
              </>
            )}
          </p>
        </form>
      )}

      {/* Login is optional (SOP §7.1) */}
      <div className="flex items-center gap-3 type-label text-cocoa-500">
        <span className="h-px flex-1 bg-blush-200" />
        or
        <span className="h-px flex-1 bg-blush-200" />
      </div>
      <Link
        href="/products"
        className="btn w-full justify-center rounded-xl bg-white px-6 py-3.5 text-ink ring-1 ring-blush-200 hover:bg-blush-50"
      >
        Continue without login
      </Link>

      <p className="text-center type-small text-cocoa-700">
        {isRegister ? "Already have an account?" : "New to Angika?"}{" "}
        <Link
          href={crossLink(isRegister ? "/login" : "/register")}
          className="font-semibold text-maroon underline-offset-2 hover:underline"
        >
          {isRegister ? "Log in" : "Create an account"}
        </Link>
      </p>
    </div>
  );
}
