# Product Catalogue, Wishlist & Mobile Admin

A Next.js app that serves the public product catalogue (customer accounts, wishlist, WhatsApp ordering) and the REST API used by the React Native admin app in `admin-app/`. Requirements are in [`SOP.txt`](./SOP.txt); coding rules for AI agents are in [`AGENTS.md`](./AGENTS.md).

## Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components), React 19, TypeScript (strict) |
| Styling | Tailwind CSS v4, shadcn/ui |
| Database | PostgreSQL on Neon, Prisma ORM 7 (`@prisma/adapter-pg`) |
| Customer auth | Auth.js v5 (Credentials, JWT sessions) |
| Admin auth | Bearer JWT (`jose`) + rotating refresh tokens |
| Images | Cloudinary (signed direct uploads from the admin app) |
| Validation | Zod v4 |
| Hosting | Vercel (web + API), Expo EAS (admin app) |

## Getting started

1. Install dependencies (also generates the Prisma client):
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in the values (Neon `DATABASE_URL`, Cloudinary keys, `AUTH_SECRET`, `ADMIN_JWT_SECRET`, `WHATSAPP_NUMBER`, seed admin details). Generate `AUTH_SECRET` with `npx auth secret` and `ADMIN_JWT_SECRET` with `openssl rand -base64 48`.
3. Create the database tables:
   ```bash
   npm run db:migrate -- --name init
   ```
4. Create the first admin, starter category and settings row (uses `SEED_ADMIN_*`; remove `SEED_ADMIN_PASSWORD` afterwards):
   ```bash
   npm run db:seed
   ```
5. Start the dev server and open http://localhost:3000:
   ```bash
   npm run dev
   ```
   The admin app talks to `http://<your-LAN-IP>:3000/api/v1/admin` during development.

## Scripts

| Script | What it does |
| --- | --- |
| `dev` / `build` / `start` | Next.js dev server, production build, production server |
| `lint` / `typecheck` | ESLint, TypeScript check |
| `db:generate` | Regenerate the Prisma client after schema changes |
| `db:migrate` | Create and apply a migration in development |
| `db:deploy` | Apply migrations in production (`prisma migrate deploy`) |
| `db:seed` | Create/update the initial admin, starter category and settings row |
| `db:studio` | Open Prisma Studio |

## Project structure

```text
app/
  (store)/                 Public site: /, /products, /products/[slug], /categories/[slug], /about, /contact
  api/auth/[...nextauth]/  Auth.js (customers)
  api/products, categories Public read-only JSON
  api/v1/admin/            Admin REST API for the mobile app (bearer token)
components/
  store/ shared/ ui/       Website components, shadcn/ui primitives
data/                      site.ts (default business details), navigation.json
hooks/                     useDebounce, useMediaQuery
lib/
  actions/                 Customer Server Actions: login, register, logout, profile, wishlist
  admin/                   Admin business logic: products, images, categories, inventory, settings, dashboard
  admin-auth/              Admin access/refresh tokens and requireAdminToken()
  api/http.ts              Route Handler helpers (route(), parseOrThrow, JSON errors)
  auth/                    Auth.js config (customers), guards, password hashing
  cloudinary/              Upload signatures, asset lookup, delete
  db/                      Public cached reads, settings, wishlist
  validations/             Zod schemas
  rate-limit.ts            Database-backed rate limiting
  whatsapp.ts              WhatsApp order message + wa.me link
prisma/                    schema.prisma, migrations/, seed.ts
types/                     Shared types; api.ts is the admin API contract
proxy.ts                   Optimistic redirects for /account, /wishlist, /login, /register
admin-app/                 React Native (Expo) admin app (not created yet)
```

## Admin API

All endpoints return `{ data }` (lists add `meta`) or `{ error: { code, message, fields? } }`. Send `Authorization: Bearer <accessToken>` except to login, refresh and logout. See `SOP.txt` §8.1 and `types/api.ts`.

Image flow: `POST /uploads/sign` → upload the file to Cloudinary → `PUT /products/:id/images` with the ordered list of `cloudinaryPublicId`s.

## Stock rules

| Quantity | Status |
| --- | --- |
| above `lowStockThreshold` | In Stock |
| 1 to `lowStockThreshold` | Low Stock |
| 0 | Out of Stock |

Availability (`AVAILABLE`, `OUT_OF_STOCK`, `UNAVAILABLE`) and visibility (`PUBLISHED`, `HIDDEN`, `ARCHIVED`) are separate fields. Only `PUBLISHED` products appear on the public site. Stock only changes through `POST /api/v1/admin/inventory/adjust` (or opening stock on create), so every change is in the inventory history.

## Deployment (Vercel)

1. Push to GitHub and import the repository in Vercel.
2. Add the environment variables from `.env.example` (production values; skip the `SEED_*` ones). Use new values for `AUTH_SECRET` and `ADMIN_JWT_SECRET`.
3. Apply migrations against the production database with `npm run db:deploy`.
4. Deploy, point the admin app's `EXPO_PUBLIC_API_URL` at the live domain, and run through the checklist in `SOP.txt` §16.

## Development status

| Phase | Status |
| --- | --- |
| 1–2 Architecture, project setup | Done (web). `admin-app/` not created yet |
| 3 Database | Schema and seed ready; needs Neon `DATABASE_URL` + first migration |
| 4 Authentication | Customer Auth.js actions and admin token API done; needs DB to test end to end |
| 5 Admin API | Done: products, images, categories, inventory, uploads, settings, dashboard |
| 6 Mobile admin app | Waiting for Figma |
| 7 Storefront UI | Layout + placeholder pages; waiting for Figma |
| 8 Accounts & wishlist | Backend done (`lib/actions`, `lib/db/wishlist.ts`); pages waiting for Figma |
| 9 WhatsApp | Message builder done (`lib/whatsapp.ts`); buttons waiting for Figma |
| 10 Remove web admin | Done |
| 11–12 Testing, deployment | Pending |
