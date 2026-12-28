# Angika backend reference

Everything the website and the admin app can call. The backend is finished; the website pages are still static and are connected by hand using this guide.

There are three ways to reach the backend:

| Who | How | Where |
|---|---|---|
| Website pages (Server Components) | Call the read functions directly; no HTTP needed | `lib/db/*` (section 3) |
| Website forms and buttons | Server Actions | `lib/actions/*` (section 4) |
| Browser code and the admin app | REST over HTTP | `/api/*` (sections 2 and 5) |

Related files: request/response types in `types/api.ts`, product types in `types/product.ts`, customer types in `types/customer.ts`, validation rules in `lib/validations/*`, editable section shapes in `lib/content/schemas.ts`. Requirements: `SOP.txt` v3.3.

---

## 1. Setup

```bash
npm install
npm run db:generate      # Prisma client (also runs on install/build)
npx prisma migrate deploy
npm run db:seed          # first admin (SEED_ADMIN_* in .env.local) + default settings
npm run db:seed:demo     # demo products, lists, lookbook, FAQs, services, business details
npm run dev
```

- **Demo data** (`db:seed:demo`): 17 products with SKUs `ANG-SR-1042`…`ANG-SR-1051` and `ANG-KT-2210`…`ANG-KT-2216`, using the images already in `public/images/`. Delete them before launch.
- **Login codes in development:** without `MSG91_AUTH_KEY`, the one-time code is printed in the `npm run dev` terminal instead of being sent.
- **Environment variables:** see `.env.example`. Secrets (`DATABASE_URL`, `AUTH_SECRET`, `ADMIN_JWT_SECRET`, `CLOUDINARY_API_SECRET`, `MSG91_AUTH_KEY`) are server-only: never prefix them with `NEXT_PUBLIC_`.

---

## 2. Public REST endpoints (no login)

### `GET /api/products`
Published products with search, filters and pagination.

| Query | Type | Notes |
|---|---|---|
| `q` | string | Searches name and description; exact SKU match |
| `category` | string | Category slug, e.g. `sarees` |
| `type` | `SAREE` \| `KURTI` \| `OTHER` | |
| `tags` | string | Comma-separated, e.g. `jamdani,festive`. Matches products with **any** of them |
| `availability` | `AVAILABLE` \| `OUT_OF_STOCK` \| `UNAVAILABLE` | |
| `minPrice`, `maxPrice` | number | Rupees |
| `sort` | `newest` (default) \| `price-asc` \| `price-desc` \| `name` \| `updated` | |
| `page` | number | Default 1 |
| `pageSize` | number | Default 12, max 100 |

Response `200`:
```json
{ "products": [ProductCardData], "total": 17, "page": 1, "pageCount": 2 }
```
Invalid filters return `400 { "error": "Invalid filters", "issues": [...] }`.

### `GET /api/categories`
`200 [{ id, name, slug, description, productCount }]`. `productCount` counts published products only.

### `GET /api/products/lookup?ids=1,2,3`
Fresh product data for items saved in the browser (the cart and the guest wishlist). Never trust names, prices or images kept in `localStorage`; look them up here.
- Up to 50 IDs.
- Returns only published products. An ID missing from the response means the product is no longer available.
- Response `200 { "data": [ProductCardData] }`. Bad `ids` return `400 { "error": "Invalid ids" }`.

### `ProductCardData` (from `types/product.ts`)
```ts
{
  id: number; name: string; slug: string; sku: string;
  productType: "SAREE" | "KURTI" | "OTHER";
  price: number;                    // rupees
  compareAtPrice: number | null;    // MRP, only when higher than price
  discountPercent: number | null;   // e.g. 25
  shortDescription: string | null;
  styleLabel: string | null;        // "Dhakai Jamdani"
  origin: string | null;            // "Phulia handloom"
  badge: string | null;             // "Bestseller"
  styleTip: string | null;          // kurti cards
  tags: string[];
  rating: { value: number; count: number } | null;   // set by the admin
  availability: "AVAILABLE" | "OUT_OF_STOCK" | "UNAVAILABLE";
  stockStatus: "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK";
  mainImage: { imageUrl: string; altText: string | null } | null;
  category: { id: string; name: string; slug: string } | null;
}
```
`ProductDetail` adds `description`, `specs: { label, value }[]`, `careInstructions: string[]` and `images: { id, imageUrl, cloudinaryPublicId, altText, displayOrder }[]` (first image = main).

`imageUrl` is either a Cloudinary URL or a local `/images/...` path (demo data). Both work with `next/image`.

---

## 3. Read functions for website pages (`lib/db/*`)

Call these from Server Components. They are server-only and cached; admin edits refresh them automatically (the first page load after an edit can still show the old version while the new one is built).

Next.js 16 note (`cacheComponents: true`): anything that reads `params`, `searchParams`, cookies or the session must run inside `<Suspense>`. The functions below don't need Suspense themselves, but a page that passes `searchParams` into them does.

### Products — `lib/db/products.ts`
| Function | Returns |
|---|---|
| `getPublishedProducts(filters)` | `{ products, total, page, pageCount }`. Filters as in `GET /api/products`; parse URL params with `productFilterSchema` from `lib/validations/product.ts` |
| `getPublishedProductBySlug(slug)` | `ProductDetail \| null` (call `notFound()` on null) |
| `getRelatedProducts(productId, categoryId, limit = 4)` | `ProductCardData[]` from the same category |
| `getPublishedProductsByIds(ids)` | `ProductCardData[]` |
| `getPublishedProductSlugs()` | slugs, e.g. for a sitemap |

### Categories — `lib/db/categories.ts`
`getCategories()` and `getCategoryBySlug(slug)`.

### Hand-picked lists and page content — `lib/db/content.ts`
| Function | Returns | Used on |
|---|---|---|
| `getPlacementProducts("HOME_BESTSELLERS")` | `ProductCardData[]` (max 12) | Home bestsellers slider |
| `getPlacementProducts("HOME_KURTIS")` | max 4 | Home "Kurtis for Every Mood" |
| `getPlacementProducts("HOME_SAREES")` | max 4 | Home "Sarees That Tell Stories" |
| `getPlacementProducts("EXCLUSIVE_TOP_SELLING")` | max 12 | Exclusive "Top Selling" |
| `getContent(key)` | The section's text/images (table below) | Every editable section |
| `getLookbookPhotos()` | `{ id, imageUrl, altText, caption, location, handle, wearing }[]` | Home lookbook grid |
| `getFaqs()` | `{ id, question, answer }[]` | Contact FAQ |
| `getWeddingServices()` | `{ id, name, bengaliName, description, note, imageUrl }[]` | Exclusive wedding cards (`imageUrl` may be null) |

Lists return only published items in the admin's order. An empty list means the admin hasn't picked anything, so hide that section.

`getContent(key)` never fails: if a section was never saved, it returns the original design text (`contentDefaults` in `lib/content/schemas.ts`), so wiring it changes nothing visually until the admin edits.

| Key | Fields |
|---|---|
| `site.announcement` | `leftText`, `message`, `code`, `codeSuffix` |
| `home.hero` | `chip`, `kicker`, `title`, `titleHighlight`, `description`, `primaryCta {label, href}`, `secondaryCta {label, href}`, `counters [{value, label}]` (max 3), `image`, `imageLabel`, `imageCaption`, `stickerTop`, `stickerBottom`, `marquee string[]` |
| `home.bestsellers` | `eyebrow`, `title`, `description` |
| `home.kurtis` / `home.sarees` | `eyebrow`, `title`, `description`, `chips string[]`, `cta {label, href}` |
| `home.story` | `eyebrow`, `title`, `lead`, `body`, `image`, `quote`, `quoteSource`, `founderName`, `founderRole`, `badge` |
| `home.quality` | `eyebrow`, `title`, `description`, `items [{title, description, tag}]` (exactly 4; icons stay fixed by position) |
| `home.lookbook` | `eyebrow`, `title`, `description`, `instagramLabel`, `instagramUrl` |
| `shop.banner` / `exclusive.banner` / `contact.banner` | `eyebrow`, `title`, `titleHighlight` (shown in italics after the title), `description`, `primaryImage`, `secondaryImage` |
| `exclusive.services` | `eyebrow`, `title`, `description`, `steps [{title, description}]` (max 4) |
| `exclusive.topSelling` | `eyebrow`, `title`, `description` |

An image field is `{ url, alt }`. Optional text fields are `""` when empty, never `undefined`.

### Business details — `lib/db/settings.ts`
| Function | Returns |
|---|---|
| `getSiteSettings()` | `businessName`, `tagline`, `aboutText`, `whatsappNumber`, `contactEmail`, `contactPhone`, `ownerName`, `address`, `city`, `region`, `postalCode`, `mapQuery`, `openingHours`, `deliveryNote`, `instagramUrl`, `facebookUrl`, `youtubeUrl` (unset ones are `null`) |
| `getWhatsAppNumber()` | Digits only, e.g. `916295351954` |
| `formatAddress(settings)` | `"Arabinda Park Lane 1, Malda, West Bengal 732101"` |
| `mapQuery(settings)` | Text for a Google Maps embed: `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed` |

Client Components can't import these. Read the value in a Server Component and pass it down as a prop (for example the WhatsApp number).

### Customer data — `lib/db/wishlist.ts` and `lib/auth/guards.ts`
Per-customer data: never cache it, and read it inside `<Suspense>`.

| Function | Returns |
|---|---|
| `getCurrentCustomer()` | `{ id, name, email, phone } \| null` (`null` = guest) |
| `requireCustomer(callbackUrl?)` | The customer, or redirects to `/login`. Use on `/account` |
| `getWishlist(customerId)` | `{ addedAt, product, isPublished, orderable, whatsappUrl }[]`. Hidden/archived items have `isPublished: false`: grey them out and show only Remove |
| `getWishlistProductIds(customerId)` | `number[]`, to fill the heart icons |
| `getWishlistCount(customerId)` | number, for the header badge |

### WhatsApp links — `lib/whatsapp.ts` (safe in Client Components)
| Function | Use |
|---|---|
| `getOrderUrl(number, { name, sku, slug, imageUrl }, { askAvailability? })` | "Order on WhatsApp" for one product (SOP §12.1). `askAvailability: true` for out-of-stock items |
| `buildEnquiryUrl(number, { name, imagePath?, href? })` | Enquiry without a SKU (e.g. a wedding service) |
| `buildCartWhatsAppUrl(number, items)` | "Send cart on WhatsApp": all cart items in one message (SOP §12.2). Build `items` from `/api/products/lookup` results, never from `localStorage` |

Product and image links in these messages use `NEXT_PUBLIC_SITE_URL`. Locally that's `http://localhost:3000`, which customers can't open: set the real domain before launch.

---

## 4. Server Actions (`lib/actions/*`)

Import and call them from Client Components (or use them as a form `action`). Every action returns:
```ts
type ActionResult<T> =
  | { ok: true; data?: T; message?: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };
```
`fieldErrors` keys match the form field names.

### Login and sign-up with a one-time code — `lib/actions/auth.ts`
Sign-up and login are the same two steps. A correct code creates the account on first use. There is no password.

**Step 1:** `requestOtp({ method: "email" | "phone", contact })`
- `contact`: an email, or a 10-digit Indian mobile number (`+91` is added automatically).
- Returns `{ ok: true, data: { identifier, resendInSeconds } }`. Keep `identifier` (the cleaned-up email or `+91…` number) for step 2. Show a resend countdown from `resendInSeconds` (30 seconds).
- Rate-limited: 10 requests per 15 minutes per IP, 5 per hour per email/phone.

**Step 2:** `verifyOtp({ identifier, code, callbackUrl?, guestWishlist? })`
- `code`: 6 digits. Codes expire after 10 minutes, work once, and allow 5 wrong tries.
- `guestWishlist`: product IDs from the browser wishlist. They're merged into the account; clear `localStorage` afterwards.
- On success it **redirects** (to `callbackUrl` if it's a same-site path, else `/`), so the call doesn't return. On failure: `{ ok: false, error }`.
- Messages never say whether an account already exists.

**Others:**
- `logout()`: signs out and redirects to `/`. Use as a form action: `<form action={logout}>`.
- `updateProfile(prevState, formData)`: field `name`. For `useActionState`. Returns `message: "Profile updated"`.

### Wishlist (logged-in customers) — `lib/actions/wishlist.ts`
`addToWishlist(productId)`, `removeFromWishlist(productId)`, `toggleWishlist(productId)` (returns `data.wishlisted`). The customer comes from the session; guests get `{ ok: false }`. Guests keep their wishlist in the browser (`localStorage` key `angika-wishlist`, max 50, SOP §8.2) and it's merged at login.

### Contact form — `lib/actions/contact.ts`
`sendContactMessage(prevState, formData)`, for `useActionState`:

| Field | Rule |
|---|---|
| `name` | 2–100 characters |
| `email` | Valid email |
| `phone` | Optional, 10–13 digits |
| `subject` | One of `CONTACT_SUBJECTS` from `lib/validations/contact.ts` |
| `message` | 10–3000 characters |
| `whatsappOptIn` | Checkbox: `"on"` when ticked |
| `website` | Hidden honeypot input; leave empty (bots fill it) |

Success: `{ ok: true, message: "Thank you! We usually reply within one working day." }`. Limited to 5 messages per hour per IP. Messages appear in the admin app.

### Cart
There is no cart on the server (SOP §8.6). Keep `{ productId, slug, quantity }` in `localStorage` (suggested key `angika-cart`, quantity 1–10, max 20 products). Fetch fresh data with `GET /api/products/lookup` and send with `buildCartWhatsAppUrl`. Leave products that are missing or not orderable out of the totals and the message.

---

## 5. Admin REST API (`/api/v1/admin/*`)

Used by the mobile admin app. JSON in, JSON out.

### Conventions
- **Auth:** send `Authorization: Bearer <accessToken>` on every endpoint except login, refresh and logout. Customer website cookies are never accepted here.
- **Success:** `{ "data": ... }`. Paginated lists: `{ "data": [...], "meta": { page, pageSize, total, pageCount } }`.
- **Errors:** `{ "error": { "code", "message", "fields"? } }`.

| Status | Code | When |
|---|---|---|
| 400 | `BAD_REQUEST` | Body isn't valid JSON, bad ID |
| 401 | `UNAUTHORIZED` | Missing/expired token: refresh, then retry once |
| 404 | `NOT_FOUND` | |
| 409 | `CONFLICT` | Duplicate slug/SKU, deleting something still in use |
| 422 | `VALIDATION_ERROR` | `fields` maps each field to its messages, e.g. `{ "price": ["Price cannot be negative"] }` |
| 429 | `RATE_LIMITED` | |
| 500 | `INTERNAL_ERROR` | Details are only in the server log |

- **Optional text fields:** `""` or `null` clears them.
- **Cache refresh:** every write refreshes the matching website pages automatically.

### 5.1 Auth
Access token lasts 15 minutes. The refresh token rotates: each refresh returns a new pair and the old refresh token stops working.

| Method | Path | Body | Response |
|---|---|---|---|
| POST | `/auth/login` | `{ email, password, deviceName? }` | `{ accessToken, accessTokenExpiresIn, refreshToken, refreshTokenExpiresAt, admin: { id, name, email, role } }`. 20 tries/15 min per IP, 5 per email |
| POST | `/auth/refresh` | `{ refreshToken }` | Same as login. `401` = log the admin out |
| POST | `/auth/logout` | `{ refreshToken }` | `204` always |
| GET | `/auth/me` | | `{ id, name, email, role }` |

The first admin comes from `npm run db:seed`; there is no sign-up endpoint.

### 5.2 Dashboard
`GET /dashboard` → `{ stats: { totalProducts, availableProducts, lowStockProducts, outOfStockProducts, hiddenProducts, newMessages }, recentProducts, recentMovements }`.

### 5.3 Products
| Method | Path | Notes |
|---|---|---|
| GET | `/products` | Query as in `GET /api/products`, plus `visibility` (`PUBLISHED`/`HIDDEN`/`ARCHIVED`) and `stock` (`IN_STOCK`/`LOW_STOCK`/`OUT_OF_STOCK`); `category` takes an ID or slug. Archived products are left out unless `visibility=ARCHIVED`. Paginated |
| POST | `/products` | Create (`201`). Body below |
| GET | `/products/:id` | Full product with images |
| PATCH | `/products/:id` | Any subset of the fields below (not `stockQuantity`) |
| DELETE | `/products/:id` | Permanent. Archive it first (`visibility: "ARCHIVED"`), else `409` |
| PUT | `/products/:id/images` | Replace the image list (section 5.5) |

Product fields:

| Field | Type | Required on create | Notes |
|---|---|---|---|
| `name` | string 2–150 | yes | |
| `slug` | string | no | Generated from the name when omitted |
| `sku` | string ≤64 | yes | Letters, numbers, `.` `_` `-`; unique |
| `price` | number | yes | Rupees, 2 decimals max |
| `compareAtPrice` | number \| null | no | MRP shown struck through |
| `productType` | `SAREE` \| `KURTI` \| `OTHER` | no (default `SAREE`) | Picks the card design |
| `categoryId` | string \| null | no | |
| `description` | string ≤5000 | no | |
| `shortDescription` | ≤300 | no | |
| `styleLabel` | ≤60 | no | e.g. "Dhakai Jamdani" |
| `origin` | ≤80 | no | e.g. "Phulia handloom" |
| `badge` | ≤30 | no | e.g. "Bestseller" |
| `styleTip` | ≤200 | no | Kurtis |
| `specs` | `[{ label ≤40, value ≤120 }]` max 12 | no | e.g. `{ "label": "Length", "value": "6.3 m with blouse piece" }` |
| `careInstructions` | string[] max 8 | no | |
| `tags` | string[] max 20 | no | Lowercased, duplicates removed; used by the shop filters |
| `ratingValue` | 0–5, one decimal \| null | no | Display rating (no reviews yet) |
| `ratingCount` | integer \| null | no | |
| `stockQuantity` | integer ≥0 | no (default 0) | **Create only**: the opening stock, recorded as `INITIAL_STOCK` |
| `lowStockThreshold` | integer | no (default 5) | |
| `availability` | `AVAILABLE` \| `OUT_OF_STOCK` \| `UNAVAILABLE` | no (default `AVAILABLE`) | |
| `visibility` | `PUBLISHED` \| `HIDDEN` \| `ARCHIVED` | no (default `HIDDEN`) | Only `PUBLISHED` shows on the website |

### 5.4 Categories
| Method | Path | Body |
|---|---|---|
| GET | `/categories` | List with product counts |
| POST | `/categories` | `{ name, slug?, description? }` |
| GET / PATCH | `/categories/:id` | PATCH: any of the create fields |
| DELETE | `/categories/:id` | `409` while any product (including archived) uses it |

### 5.5 Images (Cloudinary)
The app uploads files straight to Cloudinary; the server never receives the file.

1. `POST /uploads/sign?purpose=product` (or `purpose=content` for banners, lookbook and wedding services) → `{ cloudName, apiKey, folder, timestamp, signature, uploadUrl }`.
2. POST the file to `uploadUrl` as `multipart/form-data` with `file`, `api_key`, `timestamp`, `folder`, `signature`. Cloudinary returns `public_id` and `secure_url`. Max 10 MB; jpg, jpeg, png, webp, avif, heic.
3. Send the `public_id` to the backend:
   - **Product:** `PUT /products/:id/images` with `{ "images": [{ "id"?, "cloudinaryPublicId", "altText"? }] }`. This is the full ordered list (max 10); the first is the main image. Keep existing images by sending them again; any left out are deleted from the database and Cloudinary.
   - **Content section:** the image field `{ url: secure_url, alt, publicId }` (5.8).
   - **Lookbook photo / wedding service:** the `cloudinaryPublicId` field (5.9).

The server checks each new image in Cloudinary before saving it.

To discard an unused product upload (e.g. the admin cancelled the form): `DELETE /uploads?publicId=...` (`409` if it's attached to a product). This only works for product-folder images.

### 5.6 Inventory
| Method | Path | Notes |
|---|---|---|
| GET | `/inventory` | `{ lowStock, outOfStock }` product lists |
| POST | `/inventory/adjust` | `{ productId, reason, note?, newQuantity }` to set an exact count, **or** `{ productId, reason, note?, changeAmount }` for `+`/`-`. `reason`: `INITIAL_STOCK`, `RESTOCK`, `SALE`, `MANUAL_ADJUSTMENT`, `DAMAGED`, `RETURN`, `CORRECTION`. Returns the product and the movement (`201`) |
| GET | `/inventory/movements` | `?productId, page, pageSize` (default 20). Newest first |

Stock never changes through `PATCH /products/:id`; every change is logged here.

### 5.7 Hand-picked product lists (placements)
Pick which products appear in each list on the website.

| Method | Path | Notes |
|---|---|---|
| GET | `/placements` | All four lists: `[{ slot, label, limit, products }]` |
| GET | `/placements/:slot` | One list |
| PUT | `/placements/:slot` | `{ "productIds": [12, 4, 7] }` in display order; replaces the list. `422` if over the limit, a duplicate, or an unknown product |

| Slot | Limit | Website section |
|---|---|---|
| `HOME_BESTSELLERS` | 12 | Home bestsellers slider |
| `HOME_KURTIS` | 4 | Home "Kurtis for Every Mood" |
| `HOME_SAREES` | 4 | Home "Sarees That Tell Stories" |
| `EXCLUSIVE_TOP_SELLING` | 12 | Exclusive "Top Selling" |

Hidden or archived products stay in a list but are skipped on the website.

### 5.8 Page content (editable sections)
| Method | Path | Notes |
|---|---|---|
| GET | `/content` | `[{ key, label, updatedAt }]`; `updatedAt: null` = never edited |
| GET | `/content/:key` | `{ key, label, updatedAt, data }`. Returns the design defaults when never saved, so the editor always starts filled in |
| PUT | `/content/:key` | Body = the **whole** `data` object for that key (fields in section 3). `422` with `fields` if invalid |
| DELETE | `/content/:key` | Back to the design defaults; returns them |

- **Images in content:** keep existing ones as they are. For a new upload, send `{ "url": "<secure_url>", "alt": "...", "publicId": "<public_id>" }` (uploaded with `purpose=content`). Images a section no longer uses are deleted from Cloudinary.
- **Links** (`href`): a site path like `/products` or an `https://` URL.
- **Example:** `PUT /api/v1/admin/content/site.announcement`
  ```json
  { "leftText": "মালদা • Bengal", "message": "Free shipping above ₹1499 · Puja collection is live ✦ | Use code", "code": "PUJO10", "codeSuffix": "for 10% off" }
  ```

### 5.9 Lookbook, FAQs, wedding services
All three work the same way: ordered lists with a published switch. `id` values are strings.

| Method | Path | Notes |
|---|---|---|
| GET | `/lookbook`, `/faqs`, `/services` | All items, published or not, in display order |
| POST | same | Create (`201`); goes to the end unless `position` is given |
| PATCH | `/lookbook/:id`, `/faqs/:id`, `/services/:id` | Any subset of the fields |
| DELETE | same | Permanent; deletes the Cloudinary image too |
| PUT | `/lookbook/order`, `/faqs/order`, `/services/order` | `{ "ids": ["...", "..."] }` in the new order |

| List | Fields |
|---|---|
| Lookbook | `cloudinaryPublicId` (required on create, `purpose=content`), `altText` 3–200, `caption` 2–120, `location?`, `wearing?`, `handle?` (Instagram, `@` removed), `isPublished` (default true) |
| FAQ | `question` 5–200, `answer` 5–2000, `isPublished` |
| Wedding service | `name` 2–80, `bengaliName?`, `description` 5–400, `note?` (e.g. "Made to order"), `cloudinaryPublicId?` (`null` removes the image), `isPublished` |

### 5.10 Contact messages
| Method | Path | Notes |
|---|---|---|
| GET | `/messages` | `?status=NEW\|READ\|ARCHIVED, page, pageSize` (default 20). Newest first; archived are hidden unless asked for |
| GET | `/messages/:id` | `{ id, name, email, phone, subject, message, whatsappOptIn, status, createdAt }` |
| PATCH | `/messages/:id` | `{ "status": "READ" }` (or `NEW`, `ARCHIVED`) |
| DELETE | `/messages/:id` | Permanent |

The unread count is on the dashboard (`stats.newMessages`).

### 5.11 Business details (settings)
| Method | Path | Notes |
|---|---|---|
| GET | `/settings` | All fields listed under `getSiteSettings()` in section 3, plus `updatedAt` |
| PATCH | `/settings` | Any subset. `whatsappNumber`: country code + number, digits only (spaces, `+` and dashes are removed). `postalCode`: 6 digits. Social links: full `https://` URLs. `""` clears a field |

### 5.12 Push notifications (devices)
| Method | Path | Notes |
|---|---|---|
| POST | `/devices` | `{ "token": "ExponentPushToken[...]", "platform"?: "android" \| "ios" }`. Registers this app install (`201`). Calling it again is fine |
| DELETE | `/devices` | `{ "token": "..." }`. Stops notifications to this install; the app calls it before logout (`204`) |

Notifications are sent through the Expo Push API to every active admin's devices:
- **New contact message**, sent after the website form is saved. `data`: `{ type: "contact_message", messageId }`
- **Stock alert**, sent when a stock change moves a product into low or out of stock. `data`: `{ type: "stock_alert", productId, stockStatus }`

Stock only changes when an admin adjusts it, because orders happen on WhatsApp. Tokens Expo reports as `DeviceNotRegistered` are deleted. `EXPO_ACCESS_TOKEN` (server only, optional) is needed only if Expo's "enhanced push security" is turned on.

---

## 6. Where each page gets its data

| Page / component | Data |
|---|---|
| Header announcement bar | `getContent("site.announcement")` |
| Header login state and counts | `getCurrentCustomer()`, `getWishlistCount()`; cart count from `localStorage` |
| Footer | `getSiteSettings()`, `formatAddress()` |
| Home hero | `getContent("home.hero")` |
| Home bestsellers | `getContent("home.bestsellers")` + `getPlacementProducts("HOME_BESTSELLERS")` |
| Home kurtis / sarees | `getContent("home.kurtis" \| "home.sarees")` + `getPlacementProducts("HOME_KURTIS" \| "HOME_SAREES")` |
| Home our story | `getContent("home.story")` |
| Home quality | `getContent("home.quality")` |
| Home lookbook | `getContent("home.lookbook")` + `getLookbookPhotos()` |
| Shop `/products` | `getContent("shop.banner")` + `getPublishedProducts(filters from searchParams)` |
| Category `/categories/[slug]` | `getCategoryBySlug()` + `getPublishedProducts({ category: slug })` |
| Product `/products/[slug]` | `getPublishedProductBySlug()`, `getRelatedProducts()`, `getWhatsAppNumber()` + `getOrderUrl()` |
| Exclusive | `getContent("exclusive.banner" \| "exclusive.services" \| "exclusive.topSelling")`, `getWeddingServices()`, `getPlacementProducts("EXCLUSIVE_TOP_SELLING")` |
| Contact | `getContent("contact.banner")`, `getSiteSettings()`, `getFaqs()`; form → `sendContactMessage` |
| Cart | `localStorage` + `GET /api/products/lookup` + `buildCartWhatsAppUrl()` |
| Wishlist | Logged in: `getWishlist()`; guest: `localStorage` + `GET /api/products/lookup`. Hearts → wishlist actions |
| Login / register | `requestOtp`, then `verifyOtp` |
| Account | `requireCustomer()`, `updateProfile`, `logout` |
