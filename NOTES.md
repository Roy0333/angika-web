❯ what are the things that i need to do? like creating account & adding database or something, let me know the process & things i need to do on by one

Ran 3 shell commands

You need three accounts: Neon (database), Cloudinary (images) and later Vercel (hosting). Then you fill in .env.local and run four commands. Right now .env.local still has placeholder values for DATABASE*URL, all 3 CLOUDINARY*\*, AUTH_SECRET, WHATSAPP_NUMBER, SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD. prisma/migrations is empty, so the database tables don't exist yet.

Do these in order.

1. Neon (PostgreSQL database)

1. Sign up at https://neon.tech (the free tier is enough).
1. Create a project. Pick the region closest to you or your users (for example Singapore for India).
1. Open Dashboard, click Connect and copy the connection string. The pooled one is fine.
1. Paste it into .env.local:
   DATABASE_URL="postgresql://...neon.tech/neondb?sslmode=require"

1. Cloudinary (product images)

1. Sign up at https://cloudinary.com (free tier).
1. Open Dashboard, then API Keys. Copy the Cloud name, API Key and API Secret.
1. Fill in CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET.
1. Keep the secret private. Never add a NEXT*PUBLIC* prefix to it.

1. Auth secret

Run npx auth secret and paste the value into AUTH_SECRET. You can also generate one with openssl rand -base64 32.

4. WhatsApp number and first admin

- WHATSAPP_NUMBER: digits only, including the country code, for example 919876543210.
- SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD: the login you'll use for /admin. Use a strong password.

5. Create the tables and the admin

Run these from the project root:
npm run db:migrate -- --name init
npm run db:seed
npm run dev

- db:migrate creates the first migration and the tables in Neon.
- db:seed creates the admin account.
- npm run dev starts the app. Log in at http://localhost:3000/admin/login.

Once you've logged in successfully, delete SEED_ADMIN_PASSWORD from .env.local.

6. Later, when deploying (Vercel)

1. Push the code to GitHub. The folder isn't a git repo yet.
1. Import the repo into Vercel.
1. Add every variable from .env.local under Settings → Environment Variables. Leave out the SEED\_\* ones. Set NEXT_PUBLIC_SITE_URL to your live domain. AUTH_URL is optional on Vercel.
1. Run npm run db:deploy against the production database to apply the migrations.

I can run step 5 for you once you've filled in .env.local.

-========================================================

Do these in order. Everything goes into .env.local.

1. Reset the Neon password.
   - In Neon, go to Branches → production → Roles → neondb_owner → Reset password.
   - In .env.local, replace the old password in both DATABASE_URL and DIRECT_URL. Only the part after neondb_owner: and before @ changes.
   - Keep -pooler in DATABASE_URL only, and keep sslmode=verify-full in both.
2. Set the admin login (this becomes your login in the admin app):
   SEED_ADMIN_EMAIL="you@example.com"
   SEED_ADMIN_PASSWORD="at-least-12-characters"
3. Generate AUTH_SECRET. Run npx auth secret and paste the value it prints. (ADMIN_JWT_SECRET is already set.)
4. Set up Cloudinary.
   - Sign up at https://cloudinary.com.
   - Go to Dashboard → API Keys and fill in CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET.
   - Paste the secret into the file directly, not into this chat.
5. Set WHATSAPP_NUMBER. Use digits only, with the country code, for example 919876543210.
6. Tell me when you're done. I'll run npm run db:seed and check the admin login against the real database. After that, delete SEED_ADMIN_PASSWORD from .env.local.

Later:

- GitHub: create a private repo. The folder isn't a git repo yet, and I can set that up.
- Vercel: import the repo and add the env variables. Use new values for AUTH_SECRET and ADMIN_JWT_SECRET in production.
- Expo account: needed once the admin app is built.
- Figma designs: needed for the website pages and the admin app.

Still open: your Next.js version has two moderate security advisories. Should I run the upgrade? It would change files in place, because the folder isn't in git.
