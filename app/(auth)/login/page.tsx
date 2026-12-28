import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/components/account/AuthShell";
import { OtpAuthForm } from "@/components/account/OtpAuthForm";

export const metadata: Metadata = {
  title: "Log in",
  robots: { index: false, follow: false },
};

/** Customer login ("/login"): email or phone + one-time code, no password (SOP §7.1). Login is optional. */
export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <AuthShell
      headingId="login-heading"
      eyebrow="Welcome back"
      title="Log in to Angika"
      description="Enter your phone number or email and we'll send you a one-time code."
    >
      <Suspense fallback={<OtpAuthForm mode="login" />}>
        <LoginForm searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

/** Reads ?callbackUrl= inside <Suspense> (runtime data). */
async function LoginForm({ searchParams }: { searchParams: PageProps<"/login">["searchParams"] }) {
  const params = await searchParams;
  const callbackUrl = typeof params.callbackUrl === "string" ? params.callbackUrl : undefined;
  return <OtpAuthForm mode="login" callbackUrl={callbackUrl} />;
}
