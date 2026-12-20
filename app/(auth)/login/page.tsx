import type { Metadata } from "next";
import { AuthShell } from "@/components/account/AuthShell";
import { OtpAuthForm } from "@/components/account/OtpAuthForm";

export const metadata: Metadata = {
  title: "Log in",
  robots: { index: false, follow: false },
};

/** Customer login ("/login"): email or phone + one-time code, no password (SOP §7.1). Login is optional. */
export default function LoginPage() {
  return (
    <AuthShell
      headingId="login-heading"
      eyebrow="Welcome back"
      title="Log in to Angika"
      description="Enter your phone number or email and we'll send you a one-time code."
    >
      <OtpAuthForm mode="login" />
    </AuthShell>
  );
}
