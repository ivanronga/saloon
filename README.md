# Saloon – price list

Bilingual (HR/EN) price list for the Caffe bar, with login, user management and a CMS.
Content source: `resources/SALOON_A4.pdf` (content only, not design). Plan phases: scaffold → public list → auth → CMS edit → CMS add/reorder → users → styling → Vercel deploy.

## Local preview (Windows/macOS/Linux, Node 20+)

```bash
npm install
npm run seed      # creates .data/ (embedded Postgres) and loads the PDF content
npm run create-admin   # asks for email + password (min 12 chars); creates the first admin
npm run dev       # http://localhost:3000  (/hr, /en; admin at /login)
```

## Checks

```bash
npm run check     # lint + typecheck + unit tests
npm run e2e       # Playwright (first time: npx playwright install chromium)
```

`seed/REVIEW.md` lists assumptions made while transcribing the PDF – please confirm them.

## Deploy (Vercel + Neon)

The app runs on Vercel; data lives in a hosted Postgres (Neon). Locally nothing changes (embedded database in `.data/`).

### 1. Create the database
In the Vercel dashboard: **Storage → Create → Neon Postgres** (or add Neon from the Marketplace). Copy the **pooled** connection string (`postgres://…-pooler…/neondb?sslmode=require`).

### 2. Prepare the database (once, from your PC)
The scripts read `DATABASE_URL` from the terminal environment (they do **not** read `.env.local`).

PowerShell:
```powershell
$env:DATABASE_URL = "postgres://...your Neon string..."
npm run migrate
npm run seed
npm run create-admin
```

Git Bash / macOS / Linux:
```bash
export DATABASE_URL="postgres://...your Neon string..."
npm run migrate
npm run seed
npm run create-admin
```

- `migrate` creates the tables (safe to repeat; run it again after pulling new migrations).
- `seed` loads the PDF content. **It replaces all groups, items and settings, so run it only once on a new database** – never on a database with edited prices.
- `create-admin` asks for the first admin's email and password (min 12 characters).

### 3. Create the Vercel project
**Add New → Project → import `ivanronga/saloon`**. Framework: Next.js (auto-detected), keep the default build command. Production branch: `main`.

### 4. Environment variables (Project → Settings → Environment Variables)
| Name | Value |
|---|---|
| `DATABASE_URL` | the Neon pooled connection string (if you connected Neon through Vercel Storage this may already exist) |
| `SITE_URL` | the public address without trailing slash, e.g. `https://saloon.example.com` (used for canonical links, sitemap, robots) |

Deploy (or **Redeploy** after adding variables).

### 5. Check the deployment
- `/hr` and `/en` show the price list.
- `/login` accepts the admin you created; **Admin → Postavke / Settings** edits the anchor date; changes appear on `/hr` and `/en`.
- `/admin` without login redirects to `/login`.
- `/robots.txt` and `/sitemap.xml` use your `SITE_URL`.

### Later
- **New database migration** (after a code update): run `npm run migrate` against the Neon database, then redeploy.
- **Custom domain**: Project → Settings → Domains, then update `SITE_URL` and redeploy.
- **Backups**: Neon keeps point-in-time history on its plans; export is also possible from the Neon console.
