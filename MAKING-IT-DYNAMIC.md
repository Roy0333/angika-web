# Making the Angika website dynamic — step by step

This guide explains how to connect the static pages to the backend, in the order that works best: from the setup, through login, to fetching and showing data. It also records exactly what I did when I connected the site the first time (and then reverted, so you can do it yourself).

Read it alongside `API.md`, which lists every endpoint, function and field.

> **Status (2026-12-28):** the storefront is now fully wired, following this guide. That covers home sections, shop and category filters, product pages, cart, wishlist (guest and account), exclusive, contact form, OTP login/register and account. Use this guide as a map of how it was done. Main entry points: `lib/shop-query.ts`, `components/store/shop/ShopResults.tsx`, `components/store/cart/CartView.tsx`, `components/store/wishlist/*`, `components/store/layout/CustomerSession.tsx` and `ContentBanner.tsx`, and `hooks/*`.

---

## 0. The short answers first

| Question | Answer |
|---|---|
| Do I need Redux Toolkit? | **No.** Most data is read on the server (Server Components), so there is no client "store" to keep in sync. The only browser state is the cart and the guest wishlist, which a ~60-line custom hook handles. Section 9 explains why, and how to add Redux anyway if you want it. |
| Do I need custom hooks? | **Yes, a few small ones:** `useCart`, `useWishlist`, `useProductLookup` (and optionally `useCustomer`). Nothing else. |
| Do I need a common API URL? | **Only for the few browser-side `fetch` calls.** The website and the API are the same Next.js app on the same domain, so browser code can call `/api/...` directly. Section 2 sets up one place for it anyway, so it's easy to change later. |
| How does login work? Do I store a token? | **No token to store.** Customer login uses Server Actions + Auth.js, which sets a secure, http-only cookie. The browser sends it automatically. You never touch it in JavaScript. (Tokens are only for the mobile admin app.) |
| Should the website call `/api/v1/admin/*`? | **Never.** Those endpoints are for the admin app and need an admin token. The website uses `lib/db/*`, Server Actions and the public `/api/*` endpoints. |

---

## 1. How data reaches a page in this project

This is the most important idea, because it's different from a classic React app (where every component does `fetch` in a `useEffect`).

```
                      ┌───────────────────────────── Next.js app (one server) ─────────────────────────────┐
                      │                                                                                     │
 Browser ── page ───► │  Server Component (page.tsx) ──► lib/db/*.ts ──► Prisma ──► PostgreSQL               │
                      │        │ renders HTML with the data already in it                                   │
                      │        ▼                                                                            │
 Browser ◄── HTML ─── │  Client Component (buttons, forms, cart) ── Server Action (lib/actions/*) ──► DB     │
                      │                                          └─ fetch("/api/products/lookup") ──► DB    │
                      └─────────────────────────────────────────────────────────────────────────────────────┘
```

There are three ways to get data, and each has its place:

| Method | Where it runs | Use it for | Example |
|---|---|---|---|
| **A. Call a `lib/db` function** | Server Component | Everything shown on page load: products, banners, FAQs, settings | `const products = await getPlacementProducts("HOME_BESTSELLERS")` |
| **B. Call a Server Action** | Called from a Client Component, runs on the server | Anything the user *does*: log in, send the contact form, toggle the wishlist | `await requestOtp({ method: "phone", contact })` |
| **C. `fetch` a public `/api/*` endpoint** | Client Component | Data that depends on something only the browser knows (the cart in `localStorage`) | `fetch("/api/products/lookup?ids=1,2")` |

Rule of thumb: **use A whenever you can.** It's the fastest (no extra network hop, no loading spinner, works with SEO) and it's cached for you. Use B for actions and C only for browser-stored data.

Why not `fetch` your own API from a Server Component? It's possible, but slower (the server calls itself over HTTP), it fails during `npm run build` (no server is running yet), and you lose the automatic cache refresh. Calling `lib/db` directly does the same work in one step.

---

## 2. Step 1 — One place for the API URL

### 2.1 The environment variable

`.env.local` already has it:

```bash
NEXT_PUBLIC_SITE_URL="http://localhost:3000"     # production: https://your-domain.in
```

- `NEXT_PUBLIC_` means it's readable in the browser too. Only put public values here, never a secret.
- `lib/utils.ts` already has `absoluteUrl(path)`, which builds a full URL from it (used in WhatsApp messages).

### 2.2 Create `lib/api-client.ts`

This is the "common API URL + fetch" file you asked for. Every browser-side request goes through it, so the base URL, headers and error handling live in one place.

```ts
// lib/api-client.ts
/**
 * Small fetch wrapper for browser-side calls to this app's public API (/api/*).
 * The website and the API share a domain, so relative URLs work in the browser.
 * Set NEXT_PUBLIC_API_URL only if the API ever moves to another domain.
 */
const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "") + "/api";

export class ApiRequestError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function apiGet<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { Accept: "application/json", ...init?.headers },
    cache: "no-store",
  });
  if (!response.ok) throw new ApiRequestError(response.status, `Request failed (${response.status})`);
  return response.json() as Promise<T>;
}

/** All endpoint paths in one place. */
export const endpoints = {
  products: (query = "") => `/products${query ? `?${query}` : ""}`,
  categories: () => `/categories`,
  productLookup: (ids: number[]) => `/products/lookup?ids=${ids.join(",")}`,
};
```

Use it like this, in a Client Component:

```ts
import { apiGet, endpoints } from "@/lib/api-client";
import type { ProductCardData } from "@/types/product";

const { data } = await apiGet<{ data: ProductCardData[] }>(endpoints.productLookup([3, 7]));
```

Leave `NEXT_PUBLIC_API_URL` unset: the empty base gives `/api/...`, which is correct on localhost and in production.

You don't need this file for Server Components (method A) or Server Actions (method B): you import those functions directly.

---

## 3. Step 2 — Understand customer login (before wiring anything)

Login is passwordless: the customer types an email or phone number, gets a 6-digit code, types it in, and is logged in. The first successful login creates the account. Logging in is optional; guests can browse, keep a cart and a wishlist.

### 3.1 The flow

```
 Login page (Client Component: OtpAuthForm)
   │
   │ 1. user types phone/email, clicks "Send code"
   ▼
 requestOtp({ method, contact })                ← Server Action (lib/actions/auth.ts)
   │  • validates, rate-limits
   │  • saves a hashed code (10 min, 5 tries)
   │  • sends it with MSG91 (in dev: printed in the terminal)
   ▼
 returns { ok: true, data: { identifier, resendInSeconds } }
   │
   │ 2. form shows 6 code boxes, user types the code
   ▼
 verifyOtp({ identifier, code, callbackUrl, guestWishlist })   ← Server Action
   │  • checks the code
   │  • creates the customer if new
   │  • Auth.js sets the session cookie (http-only, 30 days)
   │  • merges the browser wishlist into the account
   ▼
 redirect(callbackUrl or "/")    ← the page reloads, now logged in
```

### 3.2 How the rest of the site knows who's logged in

- **On the server:** `await getCurrentCustomer()` returns `{ id, name, email, phone }` or `null`. It reads the cookie, so it must run inside `<Suspense>` (Next.js 16 rule for this project).
- **Protected page:** `await requireCustomer("/account")` returns the customer or redirects to `/login?callbackUrl=/account`. `proxy.ts` already does a quick redirect for `/account` too.
- **In Client Components** (header avatar, heart icons): they can't read the cookie. Read the customer on the server and pass it down (section 6.3).
- **Logout:** `<form action={logout}><button>Logout</button></form>`.

Nothing to store, no `Authorization` header, no refresh logic: the cookie does it all.

---

## 4. Step 3 — Show data on pages (Server Components)

Do this page by page. Each change is the same three moves:

1. Make the component `async` and call the `lib/db` function.
2. Replace the hard-coded text/arrays with the result.
3. Pass data down to child components as props.

### 4.1 Example: a home section

Before (static):

```tsx
export function KurtisSection() {
  return (
    <section>
      <h2>Kurtis for Every Mood</h2>
      <KurtiCard />  {/* hard-coded inside */}
      <KurtiCard />
    </section>
  );
}
```

After (dynamic):

```tsx
import { getContent, getPlacementProducts } from "@/lib/db/content";
import { KurtiCard } from "@/components/store/products/KurtiCard";

export async function KurtisSection() {
  const [content, products] = await Promise.all([
    getContent("home.kurtis"),
    getPlacementProducts("HOME_KURTIS"),
  ]);
  if (products.length === 0) return null; // the admin hasn't picked any

  return (
    <section>
      {content.eyebrow && <p>{content.eyebrow}</p>}
      <h2>{content.title}</h2>
      <div className="grid ...">
        {products.map((product) => (
          <KurtiCard key={product.id} product={product} />
        ))}
      </div>
      <Link href={content.cta.href}>{content.cta.label}</Link>
    </section>
  );
}
```

`getContent` returns the original design text until the admin edits it, so the page looks the same after this change. That makes it easy to check you wired it correctly.

### 4.2 Make the cards take a `product` prop

Every card (`ProductCard`, `KurtiCard`, `SareeCard`) becomes:

```tsx
import type { ProductCardData } from "@/types/product";
import { formatPrice } from "@/lib/utils";

type Props = { product: ProductCardData; whatsappNumber: string };

export function ProductCard({ product, whatsappNumber }: Props) {
  return (
    <article className="card-product">
      <Link href={`/products/${product.slug}`}>
        {product.mainImage ? (
          <Image src={product.mainImage.imageUrl} alt={product.mainImage.altText ?? product.name} fill />
        ) : (
          <div className="bg-sand-100" />   /* placeholder when there is no image */
        )}
      </Link>
      {product.badge && <span>{product.badge}</span>}
      <h3>{product.name}</h3>
      {product.rating && <span>★ {product.rating.value} ({product.rating.count})</span>}
      <p>{formatPrice(product.price)}</p>
      {product.compareAtPrice && <s>{formatPrice(product.compareAtPrice)}</s>}
      {product.discountPercent && <span>{product.discountPercent}% off</span>}
      {/* AddToCartButton, WishlistButton, WhatsApp link: see sections 6–7 */}
    </article>
  );
}
```

Show optional fields only when they're set: `compareAtPrice`, `rating`, `badge`, `mainImage` can all be `null`.

The WhatsApp number comes from `getWhatsAppNumber()` in a Server Component (e.g. the section), passed into the card.

### 4.3 Pages that read the URL (`params`, `searchParams`)

With `cacheComponents: true`, anything that reads the URL must be inside `<Suspense>`. Put the dynamic part in its own async component:

```tsx
// app/(store)/products/[slug]/page.tsx
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPublishedProductBySlug } from "@/lib/db/products";

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: { params: PageProps<"/products/[slug]">["params"] }) {
  const { slug } = await params;
  const product = await getPublishedProductBySlug(slug);
  if (!product) notFound();
  return <ProductSummary product={product} />;
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">) {
  const product = await getPublishedProductBySlug((await params).slug);
  return product ? { title: product.name, description: product.shortDescription ?? undefined } : {};
}
```

The shop page works the same way with `searchParams`:

```tsx
async function ShopResults({ searchParams }: { searchParams: PageProps<"/products">["searchParams"] }) {
  const raw = await searchParams;
  const parsed = productFilterSchema.safeParse(Object.fromEntries(
    Object.entries(raw).map(([k, v]) => [k, Array.isArray(v) ? v.join(",") : v]),
  ));
  const filters = parsed.success ? parsed.data : productFilterSchema.parse({});
  const { products, total, page, pageCount } = await getPublishedProducts(filters);
  // render grid, "Showing X of total", pagination links like /products?page=2&sort=price-asc
}
```

Filters, sort and pagination can be plain links and GET forms: `<form method="get">` with `name="tags"` checkboxes and `<select name="sort">`. The URL changes, the server reads it, and no client state is needed.

### 4.4 Page checklist

| Page | Change |
|---|---|
| Header announcement | `getContent("site.announcement")` |
| Footer | `getSiteSettings()` + `formatAddress()`; show social icons only when the URL is set |
| Home (6 sections) | `getContent(...)` + `getPlacementProducts(...)` / `getLookbookPhotos()` |
| Shop | Banner from `getContent("shop.banner")`; results inside Suspense (4.3) |
| Category | `getCategoryBySlug()`; `notFound()` when null; same results component with `category: slug` |
| Product | 4.3, plus `getRelatedProducts()` at the bottom |
| Exclusive | Banner, `getContent("exclusive.services")`, `getWeddingServices()`, `getPlacementProducts("EXCLUSIVE_TOP_SELLING")` |
| Contact | Banner, `getSiteSettings()` for the studio card and map, `getFaqs()`, form in section 5.2 |

---

## 5. Step 4 — Forms and buttons (Server Actions)

A Server Action is an `async` function in `lib/actions/*` that runs on the server but is called like a normal function from a Client Component. No `fetch`, no URL, no JSON parsing.

### 5.1 Login form (`components/account/OtpAuthForm.tsx`)

```tsx
"use client";
import { useState, useTransition } from "react";
import { requestOtp, verifyOtp } from "@/lib/actions/auth";

export function OtpAuthForm({ callbackUrl }: { callbackUrl?: string }) {
  const [step, setStep] = useState<"contact" | "code">("contact");
  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function sendCode(method: "email" | "phone", contact: string) {
    startTransition(async () => {
      const result = await requestOtp({ method, contact });
      if (!result.ok) return setError(result.error);
      setIdentifier(result.data!.identifier);   // keep the cleaned-up value
      // start the resend countdown from result.data!.resendInSeconds
      setStep("code");
    });
  }

  function checkCode(code: string) {
    startTransition(async () => {
      const guestWishlist = readGuestWishlistIds();   // from localStorage, section 7
      const result = await verifyOtp({ identifier, code, callbackUrl, guestWishlist });
      // success redirects, so we only get here on failure
      if (result && !result.ok) setError(result.error);
    });
  }
  // ...render the existing phone/email tabs and 6 code boxes, disabled={pending}
}
```

The login page reads `callbackUrl` from `searchParams` (inside Suspense) and passes it in, so "Log in" on the wishlist page brings the user back there.

### 5.2 Contact form, with `useActionState`

For a normal form, `useActionState` gives you the result and a pending flag in one hook:

```tsx
"use client";
import { useActionState } from "react";
import { sendContactMessage } from "@/lib/actions/contact";
import { CONTACT_SUBJECTS } from "@/lib/validations/contact";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, undefined);
  const errors = state && !state.ok ? state.fieldErrors : undefined;

  return (
    <form action={formAction}>
      <input name="name" />
      {errors?.name && <p role="alert">{errors.name[0]}</p>}
      <input name="email" type="email" />
      <input name="phone" />
      <select name="subject">{CONTACT_SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select>
      <textarea name="message" />
      <input type="checkbox" name="whatsappOptIn" />
      {/* honeypot: hidden from people, bots fill it */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button disabled={pending}>{pending ? "Sending…" : "Send message"}</button>
      {state?.ok && <p role="status">{state.message}</p>}
      {state && !state.ok && <p role="alert">{state.error}</p>}
    </form>
  );
}
```

Field `name`s must match the table in `API.md` section 4. The same pattern works for the profile form (`updateProfile`, field `name`).

---

## 6. Step 5 — Custom hooks for browser state

These are the only hooks you need. They live in `hooks/`.

### 6.1 `useCart` (`hooks/use-cart.ts`)

The cart lives in `localStorage` (no login needed). Store only IDs and quantities, never prices or names (they can change, and anyone can edit `localStorage`).

`useSyncExternalStore` is the React-recommended way to read an outside store like `localStorage`. It keeps every component (header badge, cart page, buttons) in sync, and handles server rendering correctly.

```ts
"use client";
import { useSyncExternalStore } from "react";

export type CartEntry = { productId: number; slug: string; quantity: number };
const KEY = "angika-cart";
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cached: CartEntry[] = [];

function read(): CartEntry[] {
  const raw = localStorage.getItem(KEY);
  if (raw !== cachedRaw) {             // same string → same array, so React doesn't re-render
    cachedRaw = raw;
    try { cached = raw ? JSON.parse(raw) : []; } catch { cached = []; }
  }
  return cached;
}
function write(next: CartEntry[]) {
  localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}
function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);   // other tabs
  return () => { listeners.delete(onChange); window.removeEventListener("storage", onChange); };
}

export function addToCart(productId: number, slug: string) {
  const items = read();
  const found = items.find((i) => i.productId === productId);
  write(found
    ? items.map((i) => (i.productId === productId ? { ...i, quantity: Math.min(10, i.quantity + 1) } : i))
    : [...items, { productId, slug, quantity: 1 }].slice(0, 20));
}
export const setQuantity = (id: number, q: number) =>
  write(read().map((i) => (i.productId === id ? { ...i, quantity: Math.max(1, Math.min(10, q)) } : i)));
export const removeFromCart = (id: number) => write(read().filter((i) => i.productId !== id));
export const clearCart = () => write([]);

export function useCart() {
  // null on the server / first render → show a skeleton, not "your cart is empty"
  const items = useSyncExternalStore(subscribe, read, () => null);
  const count = items?.reduce((sum, i) => sum + i.quantity, 0) ?? 0;
  return { items, ready: items !== null, count, add: addToCart, setQuantity, remove: removeFromCart, clear: clearCart };
}
```

The version I wrote first also validated each stored entry (dropping bad IDs and duplicates), because browser data can be old or edited. Add that before launch.

### 6.2 `useProductLookup` (`hooks/use-product-lookup.ts`)

Turns cart IDs into real product data through the common API client:

```ts
"use client";
import { useEffect, useState } from "react";
import { apiGet, endpoints } from "@/lib/api-client";
import type { ProductCardData } from "@/types/product";

export function useProductLookup(ids: number[] | null) {
  const [products, setProducts] = useState<Map<number, ProductCardData>>(new Map());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const key = ids?.slice().sort((a, b) => a - b).join(",") ?? "";

  useEffect(() => {
    if (ids === null) return;               // storage not read yet
    if (!key) { setLoading(false); return; }
    const controller = new AbortController();
    setLoading(true);
    apiGet<{ data: ProductCardData[] }>(endpoints.productLookup(key.split(",").map(Number)), {
      signal: controller.signal,
    })
      .then(({ data }) => { setProducts(new Map(data.map((p) => [p.id, p]))); setError(null); })
      .catch((e) => { if (!controller.signal.aborted) setError("Couldn't load products. Try again."); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();         // cancel if the cart changes mid-request
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return { products, loading, error };
}
```

An ID that's missing from `products` after loading = no longer available. Show it greyed out and leave it out of the total and the WhatsApp message.

### 6.3 `useCustomer` — passing the login state to Client Components

Client Components can't read the cookie. Read the customer **once** on the server and hand it to the client:

```tsx
// components/store/layout/CustomerSession.tsx  (Server Component)
export async function CustomerSession() {
  const customer = await getCurrentCustomer();
  const wishlistIds = customer ? await getWishlistProductIds(customer.id) : [];
  return <CustomerSync customer={customer} wishlistIds={wishlistIds} />;   // client component, renders nothing
}

// in StoreHeader.tsx
<Suspense fallback={null}><CustomerSession /></Suspense>
```

`CustomerSync` copies the props into a tiny store (same `useSyncExternalStore` pattern as the cart). `useCustomer()` reads it anywhere: the header shows "Log in" or the avatar, and the hearts know which products are saved.

Simpler alternative: render the header's profile area as a Server Component and pass `customer` as a prop to the dropdown. Use whichever you find clearer; both are fine.

### 6.4 `useWishlist` (`hooks/use-wishlist.ts`)

Two modes behind one hook:

| Who | Where the list lives | Toggle |
|---|---|---|
| Guest | `localStorage` key `angika-wishlist` (same store pattern as the cart, max 50) | write to storage |
| Logged in | Database | `toggleWishlist(productId)` Server Action |

For logged-in users, update the heart immediately (optimistic), call the action, and undo if it returns `ok: false`. After login, clear `angika-wishlist`: `verifyOtp` has already merged it into the account.

### 6.5 The buttons

```tsx
"use client";
export function AddToCartButton({ productId, slug }: { productId: number; slug: string }) {
  const { add } = useCart();
  return <button type="button" onClick={() => add(productId, slug)}>Add to cart</button>;
}
```

`WishlistButton` works the same with `useWishlist().toggle(productId, slug)`. These are small Client Components inside server-rendered cards, which is fine: a Server Component can render Client Components.

---

## 7. Step 6 — Cart and wishlist pages

### Cart page

1. `app/(store)/cart/page.tsx` (Server Component): `const number = await getWhatsAppNumber()`, then render `<CartView whatsappNumber={number} />`.
2. `CartView` (Client Component):
   - `const { items } = useCart()`
   - `const { products, loading } = useProductLookup(items?.map((i) => i.productId) ?? null)`
   - Combine: for each cart item, find its product; no product, or `availability !== "AVAILABLE"` → unavailable.
   - Total = sum of `price × quantity` for available items.
   - "Send cart on WhatsApp" → `buildCartWhatsAppUrl(whatsappNumber, availableItems)` from `lib/whatsapp.ts`.

### Wishlist page

Inside `<Suspense>`: `const customer = await getCurrentCustomer()`.
- Logged in → `await getWishlist(customer.id)` and render on the server.
- Guest → a Client Component using `useWishlist()` + `useProductLookup()`, with the "Saved on this device · Log in" notice.

---

## 8. What I did the first time (for reference)

When I connected the site, these were the changes, in this order. They're the same steps as above.

1. **Cards:** `ProductCard`, `KurtiCard`, `SareeCard` took `product: ProductCardData`; added an image placeholder and only showed MRP/rating/badge when set.
2. **Home:** each section became `async` and read `getContent` + `getPlacementProducts`/`getLookbookPhotos`; empty lists hid the section.
3. **Header/footer:** the announcement bar moved into its own async component; the footer read `getSiteSettings()`.
4. **Shop and category:** one shared results component, reading `searchParams` inside Suspense; GET-form filters, sort and page links.
5. **Product page:** Suspense + `notFound()` + `generateMetadata` + related products.
6. **Exclusive and contact:** content, services, FAQs, settings; the contact form on `useActionState`.
7. **Hooks:** a shared `localStorage` store, then `useCart`, `useWishlist`, `useCustomer`, `useProductLookup`.
8. **Session:** `CustomerSession` (server) → `CustomerSync` (client) in the header.
9. **Login:** `OtpAuthForm` called `requestOtp` and `verifyOtp`, passing `callbackUrl` and the guest wishlist.
10. **Account:** `requireCustomer()` inside Suspense, profile form on `updateProfile`, logout as a form action.

I found one Next.js 16 problem along the way, now fixed in the backend: reading the session needs `await connection()` first (in `lib/auth/guards.ts`), or pages crash when they're rebuilt after an admin edit.

---

## 9. Redux Toolkit: do you need it?

**Recommendation: don't add it.** Here's why, for this project specifically:

- Redux solves "many components need the same data that was fetched in the browser". Here, page data is fetched **on the server** and arrives inside the HTML; there's nothing to put in a client store.
- When the admin changes something, Next.js refreshes the cached server data automatically. A Redux copy in the browser would go stale and need its own refresh logic.
- The only browser state (cart, guest wishlist, who's logged in) is three small stores; `useSyncExternalStore` handles them in ~60 lines each, with cross-tab sync, and no extra library.
- Redux adds a provider, store setup and boilerplate to every Client Component that uses it, and its Provider forces a client boundary at the top of the tree.

If you still want Redux (for learning, or because your team uses it), use it **only** for browser state (cart, wishlist), never for page data:

```bash
npm install @reduxjs/toolkit react-redux
```

```ts
// lib/store/cart-slice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
type CartEntry = { productId: number; slug: string; quantity: number };

const cartSlice = createSlice({
  name: "cart",
  initialState: [] as CartEntry[],
  reducers: {
    hydrate: (_state, action: PayloadAction<CartEntry[]>) => action.payload,
    add: (state, { payload }: PayloadAction<{ productId: number; slug: string }>) => {
      const item = state.find((i) => i.productId === payload.productId);
      if (item) item.quantity = Math.min(10, item.quantity + 1);
      else if (state.length < 20) state.push({ ...payload, quantity: 1 });
    },
    remove: (state, { payload }: PayloadAction<number>) => state.filter((i) => i.productId !== payload),
  },
});
export const cartActions = cartSlice.actions;
export default cartSlice.reducer;
```

```ts
// lib/store/index.ts
import { configureStore } from "@reduxjs/toolkit";
import cart from "./cart-slice";

export const makeStore = () => configureStore({ reducer: { cart } });
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
```

```tsx
// components/shared/StoreProvider.tsx
"use client";
import { useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { makeStore, type AppStore } from "@/lib/store";
import { cartActions } from "@/lib/store/cart-slice";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore>(null);
  if (!storeRef.current) storeRef.current = makeStore();   // one store per browser, never shared between users

  useEffect(() => {
    const store = storeRef.current!;
    store.dispatch(cartActions.hydrate(JSON.parse(localStorage.getItem("angika-cart") ?? "[]")));
    return store.subscribe(() => localStorage.setItem("angika-cart", JSON.stringify(store.getState().cart)));
  }, []);

  return <Provider store={storeRef.current}>{children}</Provider>;
}
```

```ts
// hooks/redux.ts
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/lib/store";
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
```

Then wrap the store layout's children in `<StoreProvider>`. Rules if you go this way:
- Create the store per request/browser (as above), never as a module-level singleton: on the server, a shared store would leak one visitor's data to another.
- Don't use RTK Query or thunks to fetch page data; keep using `lib/db` in Server Components.
- Read `localStorage` only in `useEffect` (it doesn't exist on the server), and expect a first render with an empty cart.

---

## 10. Order of work and checks

Do it in this order; each step is useful on its own:

1. `lib/api-client.ts` (section 2).
2. Cards take `product` props (4.2).
3. Home sections, header, footer (4.1, 4.4).
4. Shop, category, product pages (4.3).
5. Exclusive and contact, plus the contact form (5.2).
6. Hooks: cart, lookup, wishlist, customer (6).
7. Cart and wishlist pages (7).
8. Login form, account page, header login state (5.1, 3.2, 6.3).

After each step:

```bash
npm run typecheck && npm run lint && npm run build
```

`npm run build` is the one that catches Next.js 16 mistakes, like reading `params`, `searchParams` or the session outside `<Suspense>`. The error names the page and the value.

Test with the demo data (`npm run db:seed:demo`):
- Change something in the admin app (or with the admin API), reload the page twice, and see it update.
- In development, the login code is printed in the `npm run dev` terminal.
- Hide a product in the cart: it should show as unavailable and drop out of the WhatsApp message.

If you get stuck on any step, tell me the page and the error message.
