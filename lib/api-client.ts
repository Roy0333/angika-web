/**
 * Small fetch wrapper for browser-side calls to this app's public API (/api/*).
 * The website and the API share a domain, so relative URLs work in the browser.
 * Set NEXT_PUBLIC_API_URL only if the API ever moves to another domain.
 * Server Components never use this: they call lib/db/* directly.
 */
const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "") + "/api";

export class ApiRequestError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiRequestError";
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

/** All public endpoint paths in one place. */
export const endpoints = {
  products: (query = "") => `/products${query ? `?${query}` : ""}`,
  categories: () => `/categories`,
  productLookup: (ids: number[]) => `/products/lookup?ids=${ids.join(",")}`,
};
