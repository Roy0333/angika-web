<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project rules (Product Catalogue, Wishlist & Mobile Admin)

Full requirements: `SOP.txt` (v3.3). Summary of what must hold for every change:

## Architecture
- This Next.js project is the only backend. It serves the customer website and the REST API at `/api/v1/admin/*` for the React Native (Expo) admin app in `admin-app/`. No separate Express/Node backend.
- The website has no admin UI. Login is optional: customers sign up and log in with an email or phone number and a one-time code (no passwords, SOP §7.1), and anyone can keep a wishlist (browser-stored for guests, merged into the account on login, SOP §8.2); ordering redirects to WhatsApp (`lib/whatsapp.ts`) with product name, ID (SKU), image URL and link. A browser-stored cart (no login, SOP §8.6) can send all its items in one WhatsApp message (SOP §12.2); names, prices and images are re-read from the database, never trusted from browser storage. No online checkout or payment.

## Structure
- No `src/`. Routes in `app/`, UI in `components/{store,account,shared,ui}`, static config in `data/`, hooks in `hooks/`, server logic in `lib/`, shared types in `types/`, schema/migrations/seed in `prisma/`.
- `app/(store)` = public site, `app/(auth)` = login/register, `app/(account)` = signed-in customer pages, `app/api/v1/admin` = admin API.
- Business logic lives in `lib/` (`lib/admin/*` for the admin API, `lib/actions/*` for customer Server Actions, `lib/db/*` for public reads). Route Handlers stay thin.
- `admin-app/` is a self-contained Expo project, excluded from the root tsconfig and ESLint. API contract: `types/api.ts`.
- Products live in PostgreSQL only. Never use JSON files as a product store.
- Website content (hand-picked product lists, section text/images, lookbook, FAQs, wedding services) is edited from the admin app (SOP §8.7). Section shapes and design defaults live in `lib/content/schemas.ts`; public reads in `lib/db/content.ts`. Demo data: `npm run db:seed:demo`.

## Frontend vs backend (SOP §15.1–15.2)
- Frontend from Figma: build static UI only, with hard-coded content, no props, no data fetching and no backend wiring. Make it dynamic only when explicitly asked.
- Backend: free hand to build whatever the SOP needs, within the security rules below.

## Stack notes
- Next.js 16 with `cacheComponents: true`. Runtime data (`cookies()`, `params`, `searchParams`, session) must be read inside `<Suspense>`. Public DB reads use `"use cache"` + `cacheTag` in `lib/db/*`; admin Route Handlers invalidate via `lib/admin/revalidate.ts` (`revalidateTag(tag, "max")`); customer Server Actions use `refresh()`/`updateTag()`. Never cache per-user data (wishlist).
- Admin Route Handlers are wrapped in `route()` from `lib/api/http.ts` (JSON errors, `unstable_rethrow`) and validate with `parseOrThrow`.
- `proxy.ts` only does optimistic redirects for `/account`, `/login`, `/register`. `/wishlist` works without login.
- Prisma ORM 7: client generated to `lib/generated/prisma` (git-ignored, regenerated on install/build). Import the singleton from `@/lib/prisma`. Run `npm run db:generate` after schema changes.
- Auth.js v5 (Credentials provider verifying a one-time code + JWT) is for customers only. OTP codes are hashed, expire in 10 minutes and allow 5 guesses. Edge-safe settings in `lib/auth/config.ts`; full setup in `lib/auth/index.ts`.
- Admin auth: HS256 access JWT (15 min, `ADMIN_JWT_SECRET`) + rotating hashed refresh tokens (`lib/admin-auth`).
- Images: admin app uploads directly to Cloudinary with a signature from `/api/v1/admin/uploads/sign`; the server verifies the asset before saving it.
- Tailwind CSS v4 (CSS-first tokens in `app/globals.css`) + shadcn/ui (`components/ui`) on the web; NativeWind in `admin-app/`. No other CSS frameworks.
- Zod v4 schemas in `lib/validations/*`.

## Security
- Every `/api/v1/admin/*` handler (except login/refresh/logout) calls `requireAdminToken(request)` itself. Customer cookies are never accepted there.
- Customer pages call `requireCustomer()`; customer Server Actions call `assertCustomer()` and take the customer ID only from the session.
- One-time-code requests and verification are rate-limited (`lib/rate-limit.ts`). Messages never reveal whether an account exists.
- Server-only modules import `"server-only"`. Never expose `CLOUDINARY_API_SECRET`, `AUTH_SECRET`, `ADMIN_JWT_SECRET`, `MSG91_AUTH_KEY` or `DATABASE_URL` to the browser or the app; never prefix them with `NEXT_PUBLIC_` or `EXPO_PUBLIC_`.
- No public admin registration. The first admin is created with `npm run db:seed`.
- Ask before destructive database operations (`migrate reset`, dropping columns/tables) or touching production data.
- Use transactions when a stock change and its `InventoryMovement` row are written together.

## Workflow
- Implement and verify one SOP phase at a time. Web: `npm run typecheck`, `npm run lint`, `npm run build`. Admin app: `npx tsc --noEmit` and `npx expo-doctor` in `admin-app/`.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
