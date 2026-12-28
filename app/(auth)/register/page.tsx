import { Suspense } from "react";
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
export default function RegisterPage({ searchParams }: PageProps<"/register">) {
  return (
    <AuthShell
      headingId="register-heading"
      eyebrow="Join the Bou Club"
      title="Create your account"
      description="Just your phone number or email, verified with a one-time code. Nothing else to fill in."
    >
      <Suspense fallback={<OtpAuthForm mode="register" />}>
        <RegisterForm searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

/** Reads ?callbackUrl= and ?email= inside <Suspense> (runtime data). */
async function RegisterForm({ searchParams }: { searchParams: PageProps<"/register">["searchParams"] }) {
  const params = await searchParams;
  const callbackUrl = typeof params.callbackUrl === "string" ? params.callbackUrl : undefined;
  const email = typeof params.email === "string" && params.email.length <= 254 ? params.email : undefined;
  return <OtpAuthForm mode="register" callbackUrl={callbackUrl} initialEmail={email} />;
}
