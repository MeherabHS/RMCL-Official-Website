# RMCL Website — Codebase Documentation

Technical reference for the **rmcl-official-platform** repo: structure, configuration, **implemented capabilities**, and **known gaps**. For a short product overview, see [README.md](./README.md).

---

## Tech stack

| Layer | Details |
|--------|---------|
| **Framework** | Next.js **16** (App Router, Turbopack in dev), React **18** |
| **Styling** | Tailwind CSS 3.x, `app/globals.css` (tokens, `rmcl-reveal`, etc.) |
| **UI** | shadcn/Radix-style components under `components/ui/`; Lucide icons |
| **Motion** | Framer Motion (hero marquee, cards, nav, team modal) |
| **Content** | Static TS modules in `lib/`; CMS-managed via PostgreSQL + Prisma; shared shapes in `types/index.ts` |
| **Database** | PostgreSQL via **Prisma 7** ORM (`prisma/schema.prisma`, `prisma.config.ts`) |
| **Auth** | Cookie-based HMAC session (`lib/auth.ts`, `middleware.ts`) |
| **Images** | `next/image`; `next.config.js` sets **`images.remotePatterns: []`** (local assets only); uploads to `public/uploads/` |
| **HTTP hardening** | CSP and security headers via `next.config.js` → `headers()` |
| **E2E** | Playwright — `playwright.config.ts`, specs in `tests/` |

---

## Implemented features (current)

### Pages and routing

- **Homepage** (`app/page.tsx`): Hero → Services → About → Insights. About and Insights sections are **CMS-driven** (fetched from PostgreSQL via `lib/cms-data.ts`, with static fallback).
- **Dynamic practice areas** `app/services/[slug]/page.tsx`: SSG via `generateStaticParams` from **`lib/services-data.ts`** keys (`public-health`, `gender-equity`, `environment-climate`, `livelihood`, `technology`, `education-tvet-skills`, …).
- **Slug migrations**: `next.config.js` **redirects** (308): `health-economics` → `livelihood`, `market-research` → `technology`, `tvet-skills` → `education-tvet-skills`.
- **Static service-line routes** under `app/services/*/` (research, monitoring-evaluation, policy, data analytics, training, technical assistance, digital transformation) — linked from **`components/blocks/services-section.tsx`** using **`lib/homepage-services-data.ts`**.
- **Service lines (long-form)** `app/service-lines/[slug]/page.tsx` where data exists.
- **Insights** `app/insights/[slug]/page.tsx` + **`lib/insights-data.ts`** + CMS database lookup.
- **About (dynamic)** `app/about/[slug]/page.tsx` — CMS-driven detail pages for about section items.
- **Team** `app/team/page.js` (client): grid, member modal, ~16 members; blank slot removed.
- **Contact** `app/contact/page.tsx`, **Privacy** `app/privacy/page.tsx`, **Terms** `app/terms/page.tsx`.
- **Admin CMS** — internal content management system (see dedicated section below).

### Global shell

- **`app/layout.tsx`**: Metadata, Inter (Google Fonts links), inline error-filter script (`dangerouslySetInnerHTML`), **Navigation**, **children**, **Footer**, **GoToTopButton** (`scroll-smooth`, `scroll-pt-*`).
- **`app/template.js`**: Page enter wrapper class for transitions.

### Homepage blocks (`components/blocks/`)

| File | Role |
|------|------|
| **`navigation.tsx`** | Fixed glass nav; **`/`** uses same horizontal padding as hero text column (`px-6 sm:px-10 lg:pl-16 xl:pl-24 lg:pr-10`); other paths use **`max-w-7xl px-6`**. Section-aware active states on home. |
| **`hero-section.tsx`** | Two-column hero, **`HOMEPAGE_STATS`** from **`lib/stats-data.ts`**, CTA, partner marquee (**`lib/partners-data.ts`**: real partners, optional `logoSize`, no placeholder tiles, floating logo strip), trusted-by arcs, gradient into blue section. |
| **`services-section.tsx`** | Grid from **`homepage-services-data.ts`**; some cards link to static **`/services/...`** pages; **`mt-auto`** for CTA only from `sm+` to avoid tall empty cards on mobile; `max-md:h-auto` on wrappers. |
| **`insights-section.tsx`** | Insights grid; heading split on mobile (e.g. “Evidence-Driven” / “Perspectives”). |
| **`footer.tsx`** | Institutional footer, legal links. |
| **`go-to-top-button.tsx`** | Floating scroll-to-top control. |

### About / content UI (`components/ui/`)

| File | Role |
|------|------|
| **`about-us-section.jsx`** | **`id="about"`**; feature image **`/assets/about-us.jpeg`**; sector tiles link to **`/services/[slug]`** (icons + copy for Public Health, **Livelihood**, Gender & Equity, Environment & Climate, **Technology**, **Education, TVET & Skills Development**); stats band uses **`HOMEPAGE_STATS`**; no “Explore Our Methodologies” CTA on image card. |
| **`contact-page.tsx`**, **`insight-detail-page.tsx`**, **`service-detail-page.tsx`** | Full-page layouts for contact, insight, and practice-area detail. |

Remaining **`components/ui/*`** includes many generated shadcn primitives (forms, dialogs, charts, etc.) — **mostly unused** on live RMCL pages but kept for scaffold consistency.

### Content modules (`lib/`)

| File | Role |
|------|------|
| **`services-data.ts`** | Practice-area copy, metadata, sidebars; keys = `[slug]` for dynamic service pages. |
| **`homepage-services-data.ts`** | Homepage service **card** titles, descriptions, tags, Lucide icon names, `id` → outbound links. |
| **`insights-data.ts`** | Insight records; slugs must match homepage + `generateStaticParams`. |
| **`partners-data.ts`** | Marquee partners; **`DEFAULT_PARTNER_LOGO_SIZE_PX`**; per-row **`logoSize`** for visual balance. |
| **`stats-data.ts`** | **`HOMEPAGE_STATS`** (hero + about band labels/values). |
| **`service-lines-data.ts`** | **`ServiceLine`** content for **`/service-lines/[slug]`** (`getServiceLineBySlug`, `getAllServiceLineSlugs`). |
| **`service-lucide-icons.ts`** | String → Lucide component map for service/offering icons (**includes e.g. `Sprout`, `Cpu`**). |
| **`auth.ts`** | Admin authentication — session creation/destruction, password hashing (scrypt), credential validation. |
| **`db.ts`** | Prisma client singleton with null-safety fallback. |
| **`cms-data.ts`** | Database fetch functions for About items and Insight posts (with graceful fallback). |
| **`slug.ts`** | URL slug generation and deduplication utilities. |
| **`security.ts`** | CSRF protection (Origin/Referer validation) and generic rate limiter. |
| **`validations.ts`** | Zod schemas for all API inputs (About, Insights, Login, Contact). |
| **`sanitize.ts`** | XSS sanitization — strips scripts, event handlers, iframes from CMS content. |
| **`utils.ts`** | `cn()` (Tailwind class merge utility). |

### Types (`types/index.ts`)

- **`Service`**, **`Insight`**, **`ServiceLine`**, supporting interfaces.

### Tests

- **`tests/*.spec.ts`**: Playwright flows (home, services, contact, insights).
- **`playwright.config.ts`**: `baseURL`, `webServer: npm run dev` (unless CI).

### Static assets (`public/assets/`)

Logos, hero, team photos, partner marks — referenced as **`/assets/...`**. Binary files not listed here; keep names **lowercase** on case-sensitive hosts.

---

## Admin CMS System (Internal)

A lightweight internal content management system that allows RMCL administrators to manage **About** and **Insights** sections without touching code.

### Admin Routes

| Route | Purpose |
|-------|---------|
| `/admin/login` | Secure login page (env-based credentials) |
| `/admin/dashboard` | Dashboard overview with navigation to managers |
| `/admin/dashboard/about` | About section CRUD — create, edit, delete, reorder cards |
| `/admin/dashboard/insights` | Insights CRUD — create, edit, delete, publish/unpublish posts |

### Authentication & Security

| Component | File | Details |
|-----------|------|---------|
| **Auth logic** | `lib/auth.ts` | HMAC-SHA256 signed cookie sessions, 8-hour expiry; scrypt password hashing; timing-safe comparisons |
| **Middleware** | `middleware.ts` | Protects all `/admin/*` routes (except `/admin/login`); validates token structure and expiry |
| **Login API** | `app/api/admin/login/route.ts` | Validates credentials from env vars; rate-limits (5 attempts / 15 min); CSRF check; Zod validation |
| **Logout API** | `app/api/admin/logout/route.ts` | Destroys session cookie (sets maxAge=0) |
| **CSRF protection** | `lib/security.ts` | Origin/Referer header validation on all mutating requests |
| **Input validation** | `lib/validations.ts` | Zod schemas for all API inputs (title, description, slug, content, etc.) |
| **XSS sanitization** | `lib/sanitize.ts` | Strips scripts, event handlers, iframes from CMS content before rendering |
| **Credentials** | `.env` / `.env.example` | `ADMIN_EMAIL`, `ADMIN_PASSWORD` or `ADMIN_PASSWORD_HASH` — **never hardcoded in frontend** |
| **Session secret** | `.env` | `SESSION_SECRET` — used for HMAC signing (min 16 chars, 64+ recommended) |

### API Routes

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| `GET` | `/api/admin/about` | No (public) | List all about items (ordered) |
| `POST` | `/api/admin/about` | Yes | Create new about item |
| `PUT` | `/api/admin/about/[id]` | Yes | Update about item |
| `DELETE` | `/api/admin/about/[id]` | Yes | Delete about item |
| `GET` | `/api/admin/insights` | No (public) | List published insights |
| `POST` | `/api/admin/insights` | Yes | Create new insight post |
| `PUT` | `/api/admin/insights/[id]` | Yes | Update insight post |
| `DELETE` | `/api/admin/insights/[id]` | Yes | Delete insight post |
| `POST` | `/api/admin/upload` | Yes | Upload image (jpg/png/webp, max 5MB) |

### Database Schema (Prisma 7 + PostgreSQL)

```prisma
model AboutItem {
  id          String   @id @default(cuid())
  title       String
  description String
  image       String
  slug        String   @unique
  order       Int
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model InsightPost {
  id        String   @id @default(cuid())
  title     String
  summary   String
  content   String
  image     String
  slug      String   @unique
  published Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### Image Upload System

- **Endpoint**: `POST /api/admin/upload`
- **Storage**: `public/uploads/` (local filesystem)
- **Validation**:
  - MIME type allowlist (image/jpeg, image/png, image/webp)
  - Extension allowlist (jpg, jpeg, png, webp)
  - Explicit blocklist (svg, html, js, php, exe, etc.)
  - Magic bytes verification (checks actual file signature)
  - Max file size: 5MB
  - Path traversal protection (resolved path must be within upload dir)
  - Filename sanitization (strips dangerous characters)
- **Naming**: `{timestamp}-{12-random-bytes-hex}.{ext}` for uniqueness
- **Path stored**: `/uploads/{filename}` in database (relative path only)

### Slug Auto-Generation

- **Utility**: `lib/slug.ts` — `generateSlug()` and `generateUniqueSlug()`
- **Logic**: Title → lowercase → strip special chars → hyphens → deduplicate with `-1`, `-2` suffix
- **Example**: "Agriculture and Rural Transformation" → `agriculture-and-rural-transformation`

### Public Website Integration

- **Homepage** (`app/page.tsx`): Fetches from DB via `lib/cms-data.ts`; falls back to static data if DB unavailable
- **About section** (`components/ui/about-us-section.tsx`): Accepts `cmsItems` prop from DB
- **Insights section** (`components/blocks/insights-section.tsx`): Accepts `cmsPosts` prop from DB
- **Dynamic pages**: `/about/[slug]` and `/insights/[slug]` resolve from DB first, then static data
- **Instant updates**: `revalidatePath()` called on every save/delete — no rebuild needed
- **`force-dynamic`**: Homepage and detail pages use `export const dynamic = 'force-dynamic'`

### CMS Data Flow

```
Admin Dashboard → API Route → Prisma → PostgreSQL
                                ↓
                         revalidatePath()
                                ↓
Public Homepage ← lib/cms-data.ts ← Prisma ← PostgreSQL
```

### Admin UI Design

- RMCL navy (`#0B1F3A`) sidebar with navigation
- White content area with rounded cards
- Modal forms for create/edit
- Image upload with preview
- Reorder controls (About section)
- Publish toggle (Insights)
- Responsive layout

---

## Configuration (repo root)

| File | Purpose |
|------|---------|
| **`package.json`** | Scripts: `dev`, `build`, `start`, `lint`, `format`, `test`, `test:ui`, `test:headed`, `db:migrate`, `db:push`, `db:seed`, `db:studio`. |
| **`next.config.js`** | `redirects()` (practice-area renames), `headers()` (CSP, X-Frame-Options, etc.), `images.remotePatterns: []`, `serverExternalPackages: ['@prisma/client']`, Turbopack. |
| **`prisma.config.ts`** | Prisma 7 configuration — datasource URL from `DATABASE_URL` env var. |
| **`prisma/schema.prisma`** | Database models: `AboutItem`, `InsightPost`. |
| **`prisma/seed.ts`** | Initial data seeder (6 about items + 6 insight posts). |
| **`.env.example`** | Template for all required environment variables. |
| **`tailwind.config.js`**, **`postcss.config.js`**, **`eslint.config.mjs`**, **`tsconfig.json`**, **`jsconfig.json`** | Tooling. |
| **`components.json`** | shadcn generator config. |

---

## Environment Variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `DATABASE_URL` | Yes | PostgreSQL connection string (Prisma format) |
| `ADMIN_EMAIL` | Yes | Admin login email (e.g. `admin@rmcl`) |
| `ADMIN_PASSWORD_HASH` | Recommended | Scrypt password hash (format: `salt:hash`, both hex). Preferred for production. |
| `ADMIN_PASSWORD` | Fallback | Plaintext password (dev only; shows warning in production if `_HASH` not set) |
| `SESSION_SECRET` | Yes | Secret for HMAC cookie signing (min 16 chars; 64+ recommended for production) |
| `SMTP_HOST` | No | Contact form email delivery |
| `SMTP_PORT` | No | SMTP port (default 587) |
| `SMTP_USER` | No | SMTP username |
| `SMTP_PASS` | No | SMTP password |
| `CONTACT_RECEIVER` | No | Email to receive contact form submissions |

---

## Security Architecture

### Application-Level Protections

| Layer | Implementation | Details |
|-------|---------------|---------|
| **Authentication** | `lib/auth.ts` | Scrypt password hashing (64-byte key); HMAC-SHA256 session tokens; timing-safe comparisons |
| **Session cookies** | `lib/auth.ts` | `httpOnly`, `secure` (prod), `sameSite: lax`, 8-hour expiry, explicit destruction on logout |
| **CSRF** | `lib/security.ts` | Origin/Referer header validation on all POST/PUT/DELETE requests |
| **Rate limiting** | `lib/security.ts`, API routes | 5 login attempts / 15 min per IP; 5 contact submissions / 15 min per IP |
| **Input validation** | `lib/validations.ts` | Zod schemas enforce type, length, format on all API inputs |
| **XSS prevention** | `lib/sanitize.ts` | Content sanitization strips scripts, event handlers, iframes, javascript: URLs |
| **File upload** | `app/api/admin/upload/route.ts` | MIME + extension + magic bytes validation; path traversal protection; SVG/executable blocklist |
| **CSP** | `next.config.js` | `default-src 'self'`; `frame-ancestors 'none'`; `base-uri 'self'`; `form-action 'self'`; `object-src 'none'` |
| **Security headers** | `next.config.js` | X-Frame-Options DENY; X-Content-Type-Options nosniff; Referrer-Policy strict-origin-when-cross-origin; Permissions-Policy |
| **Route protection** | `middleware.ts` | All `/admin/*` routes require valid session; redirects to login |
| **Error handling** | All API routes | Generic error messages; no stack traces, DB details, or env vars exposed |
| **Database** | Prisma ORM | No raw SQL; parameterized queries; unique slug constraints |

### Production Security Checklist

- [ ] `ADMIN_PASSWORD_HASH` set (not plaintext `ADMIN_PASSWORD`)
- [ ] `SESSION_SECRET` is 64+ random characters
- [ ] `DATABASE_URL` uses `?sslmode=require`
- [ ] Default credentials changed from `Dhaka@2026`
- [ ] HTTPS enabled (SSL/TLS certificate)
- [ ] `public/uploads/` directory permissions restricted
- [ ] Cloudflare or similar CDN/WAF in front of the app
- [ ] PostgreSQL backups configured
- [ ] Server firewall configured (only 80/443 exposed)
- [ ] `NODE_ENV=production` set

### Generating a Password Hash

```bash
# Using Node.js REPL:
node -e "
const crypto = require('crypto');
const password = 'YourSecurePassword';
const salt = crypto.randomBytes(16).toString('hex');
const hash = crypto.scryptSync(password, salt, 64).toString('hex');
console.log(salt + ':' + hash);
"
# Copy the output to ADMIN_PASSWORD_HASH in .env
```

---

## Performance Optimizations

### Caching Strategy

| Layer | Strategy | Details |
|-------|----------|---------|
| **Homepage** | ISR (60s revalidation) | `export const revalidate = 60` — serves cached HTML, revalidates in background |
| **CMS data** | `unstable_cache` (60s) | Database queries cached with `['cms-about-items']` / `['cms-insight-posts']` keys |
| **Detail pages** | ISR (60s revalidation) | `/about/[slug]` and `/insights/[slug]` use time-based revalidation |
| **Admin save** | `revalidatePath('/')` | Invalidates page-level cache immediately on content changes |
| **Uploaded images** | Immutable (1 year) | `Cache-Control: public, max-age=31536000, immutable` — unique filenames |
| **Static assets** | 1-day + stale-while-revalidate | `Cache-Control: public, max-age=86400, stale-while-revalidate=604800` |

### Database Optimization

- **Selective queries**: Only required fields fetched via Prisma `select` (no `SELECT *`)
- **Indexes**: `AboutItem.order`, `InsightPost(published, createdAt DESC)` for fast ordered queries
- **Singleton client**: `lib/db.ts` uses global singleton to prevent connection pool exhaustion
- **Cached results**: Public queries hit DB at most once per 60 seconds per cache key

### Bundle & Rendering

- **Server Components**: Homepage, About section, Insights section, detail pages — zero client JS for content
- **Client Components**: Only where interactivity required (nav, hero animations, admin forms)
- **Route isolation**: Admin code in `app/admin/` — never bundled into public pages
- **Lazy images**: All below-fold images use default lazy loading; only hero uses `priority`
- **`next/image`**: Automatic WebP/AVIF conversion, responsive `sizes`, optimized delivery

### What This Achieves

- **No DB call on most homepage visits** (served from ISR cache)
- **Sub-second TTFB** for cached pages
- **Minimal JS payload** for public pages (server-rendered content)
- **Instant admin updates** propagate within 60 seconds (or immediately via revalidatePath)
- **Works on any hosting** — no CDN required (but recommended for production)

---

## Project status: strengths vs gaps

### What works well

- **CMS-driven content**: About and Insights sections update instantly from admin panel.
- **ISR caching**: Homepage and detail pages served from cache; DB hit at most once per 60s.
- **SSG** for insights and practice-area slugs; predictable performance.
- **Centralized copy** in `lib/*-data.ts`; easy content edits without DB.
- **Security-minded defaults**: CSP, CSRF, rate limiting, input validation, XSS sanitization.
- **Brand-consistent UI**: blues/navy, glass cards, motion polish.
- **Accessible routing**: hash links `#services`, `#about`, `#insights`; legal pages live.
- **E2E** smoke coverage via Playwright.
- **Graceful fallback**: If DB is unavailable, public site uses static data seamlessly.
- **Rate-limited auth**: Login attempts capped at 5 per 15 minutes per IP.
- **Immutable asset caching**: Uploaded images cached for 1 year (unique filenames).

### Limitations and technical debt

| Topic | Detail |
|--------|--------|
| **Contact form** | UI only — **no** server action, email, or CRM hookup. |
| **`dangerouslySetInnerHTML`** | Root layout (fixed script); **`chart.jsx`** injects CSS — never feed **user-controlled** strings. |
| **CSP** | Includes **`unsafe-inline`** (and dev **`unsafe-eval`**) for Next/fonts/layout — tightening (nonces) is future work if threat model grows. |
| **Mixed JS/TS** | e.g. `app/team/page.js`, `about-us-section.jsx`, many `components/ui/*.jsx` alongside `.tsx` blocks — stylistic inconsistency. |
| **Unused dependency surface** | Large Radix/shadcn/Recharts stack; most components untouched by RMCL pages. |
| **Service `imagePath`** | Often **`null`** in **`services-data.ts`** — detail templates support imagery but assets may be unset. |
| **No unit test layer** | Only Playwright; no Jest/Vitest for utils or data. |
| **Duplicate content sources** | Homepage cards (**`homepage-services-data.ts`**) vs practice-area essays (**`services-data.ts`**) must be updated **in sync** when offerings change. |
| **Hero vs sections width** | Hero text uses asymmetric padding; other bands use **`max-w-7xl`** — nav special-cases **`/`** to match hero left edge only on home. |
| **`npm audit`** | Transitive issues may need **framework-aligned** upgrades; avoid blind `audit fix --force`. |
| **Image uploads** | Stored locally in `public/uploads/` — for multi-instance deployments, consider S3/CDN. |

---

## Keeping this document updated

When you add routes, rename slugs (update **`services-data.ts`** + **`next.config.js` redirects** + nav/about tiles), change **`lib/*-data.ts`**, or alter **CSP / headers**, refresh:

- The **Implemented features** and **`lib/`** descriptions.
- **Limitations** if you close an item (e.g. wire contact to an API).
- **Admin CMS** section if new admin features are added.

**Last reviewed against:** `app/layout.tsx`, `app/page.tsx`, `components/blocks/*`, `lib/services-data.ts`, `lib/homepage-services-data.ts`, `lib/partners-data.ts`, `lib/stats-data.ts`, `next.config.js`, `navigation.tsx`, `team/page.js`, `prisma/schema.prisma`, `lib/auth.ts`, `lib/cms-data.ts`, `app/admin/*`.
