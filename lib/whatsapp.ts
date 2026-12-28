import { absoluteUrl } from "@/lib/utils";

/**
 * WhatsApp ordering (SOP §12). There is no cart: the customer is sent to WhatsApp with a prefilled
 * message holding the product name, product ID (SKU) and main image URL, plus the product link.
 * Pure functions, safe on the server and in Client Components. Get the business number
 * on the server with getWhatsAppNumber() from lib/db/settings and pass it in.
 */
export type WhatsAppProduct = {
  name: string;
  sku: string;
  slug: string;
  imageUrl?: string | null;
};

/** Builds the prefilled order message. `askAvailability` is for products that are out of stock. */
export function buildOrderMessage(product: WhatsAppProduct, options: { askAvailability?: boolean } = {}) {
  const lines = [
    options.askAvailability
      ? "Hello, I would like to know when this product will be available."
      : "Hello, I would like to order this product.",
    "",
    `Product: ${product.name}`,
    `Product ID: ${product.sku}`,
  ];
  if (product.imageUrl) lines.push("", "Image:", product.imageUrl);
  lines.push("", "Link:", absoluteUrl(`/products/${product.slug}`));
  return lines.join("\n");
}

/**
 * Returns a wa.me link that opens WhatsApp with the message prefilled. The customer sends it manually.
 * `number` must be in international format; non-digits are stripped ("+91 98765 43210" → "919876543210").
 * Returns null when no number is configured, so the UI can hide the button.
 */
export function buildWhatsAppUrl(number: string, message: string) {
  const digits = number.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Convenience: order link for a product. */
export function getOrderUrl(number: string, product: WhatsAppProduct, options?: { askAvailability?: boolean }) {
  return buildWhatsAppUrl(number, buildOrderMessage(product, options));
}

/**
 * Enquiry link for static product and service cards (SOP §12): opens WhatsApp with the item name, and the
 * image URL and page link when given. Used until cards carry real product data and the SKU-based
 * buildOrderMessage() takes over. `imagePath` and `href` are site paths such as "/images/shop/x.jpg".
 */
export function buildEnquiryUrl(number: string, item: { name: string; imagePath?: string; href?: string }) {
  const lines = [`Hello, I am interested in this item.`, "", `Item: ${item.name}`];
  if (item.imagePath) lines.push("", "Image:", toAbsolute(item.imagePath));
  if (item.href) lines.push("", "Link:", absoluteUrl(item.href));
  return buildWhatsAppUrl(number, lines.join("\n"));
}

/** One cart line for the WhatsApp cart message (SOP §12.2). Values must come from the database. */
export type CartMessageItem = {
  name: string;
  sku: string;
  slug: string;
  quantity: number;
  /** Unit price in rupees. */
  unitPrice: number;
  /** Main image: a full URL (Cloudinary) or a site path. */
  imageUrl?: string | null;
};

/** How much per-item detail to include; less detail keeps long carts under the URL length limit. */
type CartDetail = "full" | "no-links" | "minimal";

const formatInr = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

const toAbsolute = (url: string) => (/^https?:\/\//.test(url) ? url : absoluteUrl(url));

/** Builds the whole-cart message: every item with SKU, quantity, price, image and link, then the total. */
export function buildCartMessage(items: CartMessageItem[], detail: CartDetail = "full") {
  const lines = ["Hello, I would like to order these items from my cart.", ""];
  items.forEach((item, i) => {
    lines.push(`${i + 1}. ${item.name}`, `   Product ID: ${item.sku}`);
    lines.push(`   Qty: ${item.quantity} × ${formatInr(item.unitPrice)}`);
    if (detail !== "minimal" && item.imageUrl) lines.push(`   Image: ${toAbsolute(item.imageUrl)}`);
    if (detail === "full") lines.push(`   Link: ${absoluteUrl(`/products/${item.slug}`)}`);
    lines.push("");
  });
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  lines.push(`Items: ${count}`, `Total: ${formatInr(total)}`);
  return lines.join("\n");
}

/** Longest wa.me URL we send; longer carts drop page links first, then image URLs (SOP §12.2). */
const MAX_URL_LENGTH = 2000;

/** wa.me link for the whole cart, trimmed to stay under MAX_URL_LENGTH. Null when no number is set. */
export function buildCartWhatsAppUrl(number: string, items: CartMessageItem[]) {
  const levels: CartDetail[] = ["full", "no-links", "minimal"];
  let url: string | null = null;
  for (const detail of levels) {
    url = buildWhatsAppUrl(number, buildCartMessage(items, detail));
    if (!url || url.length <= MAX_URL_LENGTH) return url;
  }
  return url;
}

/** The fields of a product card that go into a WhatsApp order message, with the image as a full URL. */
export function toWhatsAppProduct(product: {
  name: string;
  sku: string;
  slug: string;
  mainImage: { imageUrl: string } | null;
}): WhatsAppProduct {
  return {
    name: product.name,
    sku: product.sku,
    slug: product.slug,
    imageUrl: product.mainImage ? toAbsolute(product.mainImage.imageUrl) : null,
  };
}
