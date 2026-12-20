// Prisma CLI configuration (Prisma ORM 7).
// The CLI does not read .env files by itself, so load .env.local (used by Next.js) first.
import { config } from "dotenv";
import { defineConfig } from "prisma/config";

config({ path: ".env.local", quiet: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // process.env (not env()) so `prisma generate` works without a database URL, e.g. during CI install.
    // Migrations use the direct (non-pooled) Neon connection when DIRECT_URL is set; the app uses DATABASE_URL (pooled).
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
  },
});
