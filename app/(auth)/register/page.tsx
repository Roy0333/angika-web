import type { Metadata } from "next";
import { AuthShell } from "@/components/account/AuthShell";
import { OtpAuthForm } from "@/components/account/OtpAuthForm";

export const metadata: Metadata = {
  title: "Sign up",
  robots: { index: false, follow: false },
};

/**
 * Customer sign-up ("/register"): only an email or phone number, verified with a one-time code (SOP §7.1).
 * No password and no other details; the name can be added later on /account. Signing up is optional.
 */
export default function RegisterPage() {
  return (
    <AuthShell
      headingId="register-heading"
      eyebrow="Join the Bou Club"
      title="Create your account"
      description="Just your phone number or email, verified with a one-time code. Nothing else to fill in."
    >
      <OtpAuthForm mode="register" />
    </AuthShell>
  );
}
