/**
 * Creates (or updates the password of) the initial administrator, a starter category and the site settings row.
 * There is no public admin registration (SOP §7): this script is the only way to create the first admin,
 * who then signs in from the React Native admin app.
 *
 * Usage:
 *   Set SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD (min 12 chars) and optionally SEED_ADMIN_NAME in .env.local,
 *   then run `npm run db:seed`. Remove SEED_ADMIN_PASSWORD from .env.local afterwards.
 */
import { config } from "dotenv";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../lib/generated/prisma/client";

config({ path: ".env.local", quiet: true });

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD;
  const name = process.env.SEED_ADMIN_NAME?.trim() || "Administrator";

  if (!email || !password) {
    throw new Error("Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env.local before seeding.");
  }
  if (password.length < 12) {
    throw new Error("SEED_ADMIN_PASSWORD must be at least 12 characters.");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const admin = await prisma.admin.upsert({
    where: { email },
    update: { passwordHash, name },
    create: { email, name, passwordHash, role: "SUPER_ADMIN" },
  });
  console.log(`Admin ready: ${admin.email} (${admin.role})`);

  await prisma.category.upsert({
    where: { slug: "uncategorised" },
    update: {},
    create: { name: "Uncategorised", slug: "uncategorised", description: "Products without a category yet." },
  });
  console.log("Starter category ready: uncategorised");

  // Business details row edited from the admin app. Existing values are never overwritten.
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: { id: "default", businessName: "Angika" },
  });
  console.log("Site settings ready");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
