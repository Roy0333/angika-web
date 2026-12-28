/**
 * Contract for the admin REST API (/api/v1/admin/*) used by the React Native admin app (SOP §8.1).
 * Keep admin-app/types in sync with this file.
 * Dates are ISO strings and prices are numbers once serialised to JSON.
 */
import type {
  AdminRole,
  Availability,
  InventoryReason,
  MessageStatus,
  PlacementSlot,
  ProductType,
  Visibility,
} from "@/lib/generated/prisma/enums";
import type { StockStatus } from "@/lib/inventory";

export type ApiErrorCode =
  | "BAD_REQUEST"
  | "VALIDATION_ERROR"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "RATE_LIMITED"
  | "INTERNAL_ERROR";

export type ApiErrorBody = {
  error: { code: ApiErrorCode; message: string; fields?: Record<string, string[]> };
};

export type ApiData<T> = { data: T };
export type ApiList<T> = { data: T[]; meta: PageMeta };
export type PageMeta = { page: number; pageSize: number; total: number; pageCount: number };

// ----- Auth -----

export type AdminProfile = { id: string; name: string; email: string; role: AdminRole };

export type AuthTokens = {
  accessToken: string;
  /** Seconds until the access token expires. */
  accessTokenExpiresIn: number;
  refreshToken: string;
  refreshTokenExpiresAt: string;
};

export type LoginResponse = AuthTokens & { admin: AdminProfile };

// ----- Catalogue -----

export type AdminImage = {
  id: string;
  imageUrl: string;
  cloudinaryPublicId: string;
  altText: string | null;
  displayOrder: number;
};

export type AdminCategory = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  productCount: number;
  createdAt: string;
  updatedAt: string;
};

export type ProductSpec = { label: string; value: string };

export type AdminProductListItem = {
  id: number;
  name: string;
  slug: string;
  sku: string;
  productType: ProductType;
  price: number;
  compareAtPrice: number | null;
  badge: string | null;
  stockQuantity: number;
  lowStockThreshold: number;
  stockStatus: StockStatus;
  availability: Availability;
  visibility: Visibility;
  category: { id: string; name: string; slug: string } | null;
  mainImage: { imageUrl: string; altText: string | null } | null;
  updatedAt: string;
};

export type AdminProduct = AdminProductListItem & {
  description: string | null;
  shortDescription: string | null;
  styleLabel: string | null;
  origin: string | null;
  styleTip: string | null;
  specs: ProductSpec[];
  careInstructions: string[];
  tags: string[];
  ratingValue: number | null;
  ratingCount: number | null;
  images: AdminImage[];
  createdAt: string;
};

// ----- Inventory -----

export type AdminInventoryMovement = {
  id: string;
  productId: number;
  productName: string;
  previousQuantity: number;
  newQuantity: number;
  changeAmount: number;
  reason: InventoryReason;
  note: string | null;
  adminName: string | null;
  createdAt: string;
};

export type DashboardResponse = {
  stats: {
    totalProducts: number;
    availableProducts: number;
    lowStockProducts: number;
    outOfStockProducts: number;
    hiddenProducts: number;
    /** Unread contact form messages. */
    newMessages: number;
  };
  recentProducts: AdminProductListItem[];
  recentMovements: AdminInventoryMovement[];
};

// ----- Uploads -----

export type UploadSignature = {
  cloudName: string;
  apiKey: string;
  folder: string;
  timestamp: number;
  signature: string;
  /** POST the file here as multipart/form-data with the fields above (api_key, folder, timestamp, signature). */
  uploadUrl: string;
};

// ----- Settings -----

export type SiteSettingsData = {
  businessName: string;
  tagline: string | null;
  aboutText: string | null;
  whatsappNumber: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  ownerName: string | null;
  /** Street line. */
  address: string | null;
  city: string | null;
  region: string | null;
  postalCode: string | null;
  mapQuery: string | null;
  openingHours: string | null;
  deliveryNote: string | null;
  instagramUrl: string | null;
  facebookUrl: string | null;
  youtubeUrl: string | null;
  updatedAt: string | null;
};

// ----- Storefront content -----

/** A hand-picked product list on the website, in display order. */
export type AdminPlacement = {
  slot: PlacementSlot;
  label: string;
  /** Most products the slot shows. */
  limit: number;
  products: AdminProductListItem[];
};

export type AdminContentSummary = { key: string; label: string; updatedAt: string | null };

/** One editable section. `data` matches the section's schema in lib/content/schemas.ts. */
export type AdminContent = AdminContentSummary & { data: Record<string, unknown> };

export type AdminLookbookPhoto = {
  id: string;
  imageUrl: string;
  cloudinaryPublicId: string;
  altText: string;
  caption: string;
  location: string | null;
  handle: string | null;
  wearing: string | null;
  position: number;
  isPublished: boolean;
  updatedAt: string;
};

export type AdminFaqItem = {
  id: string;
  question: string;
  answer: string;
  position: number;
  isPublished: boolean;
  updatedAt: string;
};

export type AdminWeddingService = {
  id: string;
  name: string;
  bengaliName: string | null;
  description: string;
  note: string | null;
  imageUrl: string | null;
  cloudinaryPublicId: string | null;
  position: number;
  isPublished: boolean;
  updatedAt: string;
};

export type AdminContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  whatsappOptIn: boolean;
  status: MessageStatus;
  createdAt: string;
};

// ----- Push notifications -----

/**
 * `data` payload of admin app notifications, used to open the right screen when one is tapped.
 * Registered with POST /api/v1/admin/devices, removed with DELETE /api/v1/admin/devices.
 */
export type AdminNotificationData =
  | { type: "contact_message"; messageId: string }
  | { type: "stock_alert"; productId: number; stockStatus: "LOW_STOCK" | "OUT_OF_STOCK" };
