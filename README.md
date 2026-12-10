<p align="center">
  <img src=".github/banner.png" alt="RMCL — Research and Management Consultants Ltd: official website" width="100%">
</p>

<h1 align="center">RMCL Website</h1>

<p align="center">
  The official website of <strong>Research &amp; Management Consultants Ltd (RMCL)</strong>,<br>
  a research, evaluation and consulting firm working in Bangladesh and internationally.
</p>

<p align="center">
  <a href="https://rm-consultants.asia">rm-consultants.asia</a>
</p>

<p align="center">
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css&logoColor=white">
  <img alt="Static export" src="https://img.shields.io/badge/Output-static_HTML-1E90FF">
  <img alt="nginx" src="https://img.shields.io/badge/Served_by-nginx-009639?logo=nginx&logoColor=white">
</p>

---

## At a glance

- **Fully static.** `npm run build` writes plain HTML, CSS, JavaScript and images to `out/`. nginx serves those files. There is no Node.js process, no PM2, no database and no admin panel in production, so the server uses almost no memory.
- **Content lives in code.** Team, reports, case studies, services and FAQs are TypeScript files. Edit, deploy, done.
- **One-command deploy** to a DigitalOcean Droplet, with automatic HTTPS and an automatic rollback if anything fails.
- **Contact form without a backend.** nginx itself sends the email through Brevo; the only setup is pasting your Brevo key into one file.
- **SEO-first.** Sitemap, canonical URLs, Open Graph images, JSON-LD (Organization, Article, FAQPage, breadcrumbs) and FAQs on every service page.

## What's on the site

| Section | URL |
|---------|-----|
| Home | `/` |
| Services and service lines | `/services/<slug>`, `/service-lines/<slug>` |
| Our work: case studies and reports | `/case-studies`, `/case-studies/<slug>`, `/insights/<slug>` |
| Team | `/team` |
| Contact | `/contact` |
| Legal and credits | `/privacy`, `/terms`, `/credits` |

## Editing content

Change the file, then [deploy](#deploying).

| What | Where |
|------|-------|
| Team members (names, roles, bios, photos, order) | `lib/team-data.ts`. People appear in the order of the `members` list; `LEAD_IDS` picks who gets a leadership card. Photos go in `public/assets/`. |
| Reports (`/insights/<slug>`) | `components/preview3/pages/insights/report-studies.ts`, with the "at a glance" facts in `study-facts.ts` next to it. Report covers go in `public/uploads/`. |
| Case studies | `lib/case-studies-data.ts`; covers are mapped in `CASE_COVER` in `components/preview3/pages/case-studies/shared.tsx` |
| Services and service lines | `lib/services-data.ts`, `lib/*-service-page-data.ts`, `lib/service-lines-data.ts` |
| FAQs (all pages) | `components/preview3/pages/services/faqs.ts` |
| Photos used across the site | `components/preview3/photos.ts` |
| "Last updated" date in the sitemap | `CONTENT_UPDATED` in `app/sitemap.ts` |

**Adding a team member:** copy an entry in `lib/team-data.ts`, give it a new `id`, fill in the fields, and add the photo to `public/assets/`. Images are resized automatically when the site is built.

**Adding a report:** add an entry to `report-studies.ts` (its key becomes the URL `/insights/<key>`), put the cover in `public/uploads/`, and add its facts to `study-facts.ts`.

## Running it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

The contact form only sends from the live server (nginx handles it), so locally it shows an error message; everything else works.

To check the real static output:

```bash
npm run build        # writes out/
npx serve out        # or any static file server
```

### What the build does

1. **`prebuild`** (`scripts/build-images.mjs`): makes WebP copies of every photo at several widths in `public/_img/` (git-ignored). Only new or changed images are processed. `lib/image-loader.ts` points `next/image` at these files, so phones get small images without an image server.
2. **`next build`**: renders every page to `out/`.
3. **`postbuild`** (`scripts/fix-export-segments.mjs`): fixes the names of link-prefetch files when building on Windows (a Next.js bug there). On Linux it does nothing.

## Contact form

The form posts to `/api/contact`. On the server, nginx answers that request itself: its JavaScript module (njs) runs `deploy/rmcl-contact.js`, which checks the fields and sends the inquiry through the Brevo API. Nothing runs or uses memory while nobody is submitting, and the Brevo key never reaches the browser.

**Setup:** open `deploy/contact-keys.conf` (git-ignored, never committed) and fill in three values. If the file doesn't exist yet, copy `deploy/contact-keys.example.conf`.

| Setting | Value |
|---------|-------|
| `rmcl_brevo_api_key` | Brevo → SMTP & API → API keys (starts with `xkeysib-`) |
| `rmcl_sender_email` | A sender address verified in Brevo |
| `rmcl_receiver_email` | Where inquiries should arrive |

Only the API key is needed, not the SMTP password: DigitalOcean blocks outgoing SMTP, while the API works over HTTPS. Until a key is set, the form tells visitors to email info@rm-consultants.asia.

## Deploying

One command, from Git Bash on Windows or any terminal, in the project folder:

```bash
bash deploy/deploy.sh root@YOUR_DROPLET_IP
```

Use it for the first deploy and every update. It:

1. checks the keys file, builds the site, and confirms the build is complete, all before uploading anything;
2. uploads `out/` to `/var/www/rmcl/out`, swapping it in at once so visitors never see a half-copied site;
3. runs `deploy/server-setup.sh` on the Droplet, which installs nginx, its JavaScript module and certbot when missing, gets or renews the HTTPS certificate, installs `deploy/nginx-rmcl.conf` (pages, redirects, security headers, caching, gzip, contact form) and checks that the homepage and the form handler answer.

Before the first deploy, point the DNS A records for `rm-consultants.asia` and `www.rm-consultants.asia` at the Droplet.

If the Droplet still runs the previous Node.js version of the site, the setup script reminds you to stop it to free its memory: `pm2 delete all && pm2 save && pm2 unstartup systemd`.

### Why a deploy can't break the live site

- **The keys file is checked** line by line (`deploy/check-keys.sh`) on your computer and again on the server, before nginx reads it. Only the three `set` lines with plain characters are allowed, so typos, stray quotes or injected nginx directives are refused and nothing changes on the server.
- **Every nginx config is tested** with `nginx -t` before it is used, and `/etc/nginx` is backed up first (`/root/nginx-backups/`, last 10 kept).
- **Automatic rollback:** if any step fails, or the homepage doesn't answer afterwards, the previous nginx setup and the previous copy of the site are restored.
- **The form is isolated:** errors in the contact handler, including Brevo being down (10-second limit), only affect `/api/contact`. If nginx's JavaScript module can't be installed, the site still goes live without the form.
- **The form is hardened:** it accepts only JSON posts from the site itself, checks email addresses strictly, strips line breaks from single-line fields (no email-header injection), HTML-escapes everything in the email, limits sizes, uses a honeypot field against bots, and allows at most 5 submissions a minute per visitor.

## Project layout

```
app/(site)/              public pages
app/sitemap.ts, robots.ts  built once at build time
components/preview3/     the site's components (folder name is historical)
lib/                     content data, image loader, helpers
public/                  photos, report covers (uploads/), brand assets
deploy/                  deploy script, server setup, nginx config, contact-form handler and keys
scripts/                 build steps (image resizing, Windows export fix)
.github/                 README banner and the repository's social preview image
```

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router, `output: 'export'`) |
| UI | React 19, Tailwind CSS 4, Motion, Lucide icons |
| Images | `next/image` with a custom loader; WebP variants made by `sharp` at build time |
| Hosting | nginx on a DigitalOcean Droplet; Let's Encrypt HTTPS via certbot |
| Contact form | nginx njs module → Brevo transactional email API |
| Quality | TypeScript, ESLint, Playwright |

---

<p align="center">© Research &amp; Management Consultants Ltd</p>
