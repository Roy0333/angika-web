import "server-only";
import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import { authConfig } from "@/lib/auth/config";
import { consumeOtp } from "@/lib/auth/otp";
import { otpVerifySchema } from "@/lib/validations/auth";

/**
 * Auth.js (NextAuth v5) for website customers (SOP §7.1). Passwordless:
 * - The "otp" Credentials provider checks a one-time code sent to an email or phone (lib/auth/otp.ts).
 * - A correct code for an unknown email/phone creates the account, so sign-up and login are one flow.
 * - JWT sessions in an encrypted HTTP-only cookie, so no session tables are needed.
 * - Rate limiting happens in the Server Actions (lib/actions/auth.ts) before signIn is called.
 */
export const { handlers, auth, signIn, signOut, unstable_update } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      id: "otp",
      credentials: { identifier: {}, code: {} },
      async authorize(raw) {
        const parsed = otpVerifySchema.safeParse(raw);
        if (!parsed.success) throw new CredentialsSignin();

        const { identifier } = parsed.data;
        const channel = await consumeOtp(identifier, parsed.data.code);
        if (!channel) throw new CredentialsSignin();

        const now = new Date();
        const customer =
          channel === "EMAIL"
            ? await prisma.customer.upsert({
                where: { email: identifier },
                update: { emailVerifiedAt: now },
                create: { email: identifier, emailVerifiedAt: now },
              })
            : await prisma.customer.upsert({
                where: { phone: identifier },
                update: { phoneVerifiedAt: now },
                create: { phone: identifier, phoneVerifiedAt: now },
              });

        return { id: customer.id, name: customer.name, email: customer.email, phone: customer.phone };
      },
    }),
  ],
});
