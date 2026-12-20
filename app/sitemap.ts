import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Static public pages. Product and category URLs are added in Phase 7
// (via getPublishedProductSlugs / getCategories from lib/db).
const staticRoutes = ["", "/products", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return staticRoutes.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === "" || path === "/products" ? "daily" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
