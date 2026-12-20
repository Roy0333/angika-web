import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/lib/auth/config";

const { auth } = NextAuth(authConfig);

/**
 * Optimistic redirects for customer pages (SOP §7.1):
 * - signed-out visitors on /account go to /login?callbackUrl=... (/wishlist works without login, SOP §8.2)
 * - signed-in customers on /login or /register go to /account
 * This is NOT the security boundary: pages call requireCustomer() and Server Actions call assertCustomer().
 * The admin API (/api/v1/admin/*) uses bearer tokens and is not matched here.
 */
const AUTH_PAGES = ["/login", "/register"];

export const proxy = auth((req) => {
  const { pathname, search } = req.nextUrl;
  const signedIn = Boolean(req.auth?.user);
  const isAuthPage = AUTH_PAGES.includes(pathname);

  if (!signedIn && !isAuthPage) {
    const url = new URL("/login", req.nextUrl);
    url.searchParams.set("callbackUrl", pathname + search);
    return NextResponse.redirect(url);
  }
  if (signedIn && isAuthPage) {
    return NextResponse.redirect(new URL("/account", req.nextUrl));
  }
  return NextResponse.next();
});

export const config = {
  matcher: ["/account/:path*", "/login", "/register"],
};
