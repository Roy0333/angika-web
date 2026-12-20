import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/lib/auth";
import type { SessionCustomer } from "@/types/customer";

/** Returns the signed-in customer, or null. Reads the session cookie, so call it inside <Suspense>. */
export async function getCurrentCustomer(): Promise<SessionCustomer | null> {
  // Auth.js draws random values before it reads the cookie, which Cache Components treats as prerender IO.
  // Marking the read as request-time first keeps it out of the static shell.
  await connection();
  const session = await auth();
  const user = session?.user;
  if (!user?.id) return null;
  return { id: user.id, name: user.name ?? null, email: user.email ?? null, phone: user.phone ?? null };
}

/**
 * For customer pages (/account): redirects to /login when signed out.
 * proxy.ts only does an optimistic redirect; this is the real server-side check.
 */
export async function requireCustomer(callbackUrl?: string): Promise<SessionCustomer> {
  const customer = await getCurrentCustomer();
  if (!customer) redirect(callbackUrl ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}` : "/login");
  return customer;
}

export class UnauthorizedError extends Error {
  constructor(message = "Please log in to continue") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

/** For Server Actions: throws instead of redirecting. Customer IDs always come from here, never from input. */
export async function assertCustomer(): Promise<SessionCustomer> {
  const customer = await getCurrentCustomer();
  if (!customer) throw new UnauthorizedError();
  return customer;
}
