import type { NextAuthConfig } from "next-auth";

/**
 * Shared Auth.js settings for website customers, with no database access so proxy.ts can import it cheaply.
 * Providers that touch the database are added in lib/auth/index.ts.
 * Admins do NOT use Auth.js: the mobile admin app uses bearer tokens (lib/admin-auth).
 */
export const authConfig = {
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 30 }, // 30 days
  pages: { signIn: "/login" },
  trustHost: true,
  providers: [],
  callbacks: {
    jwt({ token, user, trigger, session }) {
      if (user?.id) {
        token.id = user.id;
        token.phone = (user as { phone?: string | null }).phone ?? null;
      }
      // unstable_update({ user: { name } }) after a profile change keeps the session in step.
      if (trigger === "update" && typeof session?.user?.name === "string") token.name = session.user.name;
      return token;
    },
    session({ session, token }) {
      session.user.id = token.id;
      session.user.phone = token.phone ?? null;
      return session;
    },
  },
} satisfies NextAuthConfig;
