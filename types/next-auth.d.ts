import type { DefaultSession } from "next-auth";

// Adds the customer id to the Auth.js session and JWT.
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      /** E.164 phone when the customer signed in with a phone code. */
      phone: string | null;
    } & DefaultSession["user"];
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    id: string;
    phone?: string | null;
  }
}
