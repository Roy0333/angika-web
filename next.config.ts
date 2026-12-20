import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Dev only: lets a phone on the same Wi-Fi open "next dev" by LAN IP (e.g. http://192.168.1.5:3000). Without
  // this, Next blocks the dev JavaScript for that origin, so nothing interactive (like the mobile menu) works.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  experimental: {
    agentUpgrade: "security",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Only product images from this project's Cloudinary account (SOP §9).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: `/${process.env.CLOUDINARY_CLOUD_NAME ?? "*"}/image/upload/**`,
      },
    ],
  },
  // Images are uploaded by the admin app straight to Cloudinary (signed), so Server Actions keep the default body limit.
};

export default nextConfig;
