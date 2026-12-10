<p align="center">
  <img src=".github/banner.png" alt="RMCL logo, Research and Management Consultants Ltd, rm-consultants.asia" width="100%">
</p>

<h1 align="center">Research and Management Consultants Ltd</h1>

<p align="center">
  The official website of RMCL, a research, evaluation and consulting firm working in Bangladesh and internationally.<br>
  <a href="https://rm-consultants.asia"><strong>rm-consultants.asia</strong></a>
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

- **Fully static.** `npm run build` writes plain HTML, CSS, JavaScript and images to `out/`, and nginx serves those files. No Node.js process, no PM2, no database and no admin panel run in production, so the server uses almost no memory.
- **Content lives in code.** Team, reports, case studies, services and FAQs are TypeScript files: edit, deploy, done.
- **One-command deploy** to a DigitalOcean Droplet, with automatic HTTPS and an automatic rollback if anything fails.
- **Contact form without a backend.** nginx itself sends the email through Brevo; the only setup is pasting the Brevo key into one file.
- **SEO-first.** Sitemap, canonical URLs, Open Graph images, JSON-LD (Organization, Article, FAQPage, breadcrumbs) and FAQs on every service page.

## The website

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://rm-consultants.asia/"><img src=".github/screenshots/home.jpg" alt="Homepage"></a>
      <p><strong>Home</strong> · <code>/</code><br>Hero with the RMCL globe intro, services, sectors, recent work, offices and FAQs.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://rm-consultants.asia/services/public-health"><img src=".github/screenshots/services.jpg" alt="Service page"></a>
      <p><strong>Services</strong> · <code>/services/&lt;slug&gt;</code>, <code>/service-lines/&lt;slug&gt;</code><br>One page per practice area and service line, each with its own FAQs.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://rm-consultants.asia/case-studies"><img src=".github/screenshots/our-work.jpg" alt="Our work"></a>
      <p><strong>Our work</strong> · <code>/case-studies</code><br>Case studies and reports in one list, with the report covers.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://rm-consultants.asia/insights/agriculture-national-farmers-needs-assessment-for-digital-transformation"><img src=".github/screenshots/report.jpg" alt="Report page"></a>
      <p><strong>Reports and case studies</strong> · <code>/insights/&lt;slug&gt;</code>, <code>/case-studies/&lt;slug&gt;</code><br>Challenge, RMCL's role, methods, outputs and value delivered.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://rm-consultants.asia/team"><img src=".github/screenshots/team.jpg" alt="Team page"></a>
      <p><strong>Team</strong> · <code>/team</code><br>Leadership cards and the full team, with a profile for each person.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://rm-consultants.asia/contact"><img src=".github/screenshots/contact.jpg" alt="Contact page"></a>
      <p><strong>Contact</strong> · <code>/contact</code><br>Inquiry form (sent through Brevo), offices in Dhaka and Nairobi.</p>
    </td>
  </tr>
</table>

Also: `/privacy`, `/terms`, `/credits`, a custom 404 page, `sitemap.xml` and `robots.txt`.

## Editing content

Change the file, then [deploy](#deploying).

| Page | What | Where |
|------|------|-------|
| <img src=".github/screenshots/team.jpg" width="220" alt="Team page"> | **Team members**: names, roles, bios, photos and order | `lib/team-data.ts`. People appear in the order of the `members` list; `LEAD_IDS` picks who gets a leadership card. Photos go in `public/assets/`. |
| <img src=".github/screenshots/report.jpg" width="220" alt="Report page"> | **Reports** (`/insights/<slug>`) | `components/preview3/pages/insights/report-studies.ts`, plus the "at a glance" facts in `study-facts.ts` next to it. Covers go in `public/uploads/`. |
| <img src=".github/screenshots/our-work.jpg" width="220" alt="Our work"> | **Case studies** | `lib/case-studies-data.ts`; covers are mapped in `CASE_COVER` in `components/preview3/pages/case-studies/shared.tsx` |
| <img src=".github/screenshots/services.jpg" width="220" alt="Service page"> | **Services and service lines** | `lib/services-data.ts`, `lib/*-service-page-data.ts`, `lib/service-lines-data.ts` |
| <img src=".github/screenshots/home.jpg" width="220" alt="Homepage"> | **FAQs, photos, sitemap date** | FAQs: `components/preview3/pages/services/faqs.ts`. Photos: `components/preview3/photos.ts`. Sitemap date: `CONTENT_UPDATED` in `app/sitemap.ts`. |

**Adding a team member:** copy an entry in `lib/team-data.ts`, give it a new `id`, fill in the fields and add the photo to `public/assets/`. Images are resized automatically when the site is built.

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

| Build step | What it does |
|------------|--------------|
| `prebuild` (`scripts/build-images.mjs`) | Makes WebP copies of every photo at several widths in `public/_img/` (git-ignored). Only new or changed images are processed. `lib/image-loader.ts` points `next/image` at them, so phones get small images without an image server. |
| `next build` | Renders every page to `out/`. |
| `postbuild` (`scripts/fix-export-segments.mjs`) | Fixes the names of link-prefetch files when building on Windows (a Next.js bug there). On Linux it does nothing. |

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

<p align="center">
  <img src=".github/deployment.png" alt="Deployment: build on your computer, upload, nginx on the DigitalOcean Droplet serves the site and sends the contact form through Brevo" width="100%">
</p>

One command, from Git Bash on Windows or any terminal, in the project folder:

```bash
bash deploy/deploy.sh root@YOUR_DROPLET_IP
```

Use it for the first deploy and every update.

| Step | Where | What happens |
|------|-------|--------------|
| 1 | Your computer | Checks the keys file, runs `npm run build`, confirms the build is complete. Nothing is uploaded if any check fails. |
| 2 | Upload | `out/` is unpacked next to the live copy on the Droplet (`/var/www/rmcl/out`) and swapped in at once; the previous copy is kept for rollback. |
| 3 | Droplet | `deploy/server-setup.sh` installs nginx, its JavaScript module and certbot when missing, gets or renews the HTTPS certificate, installs `deploy/nginx-rmcl.conf` (pages, redirects, security headers, caching, gzip, contact form) and checks that the homepage and the form handler answer. |

Before the first deploy, point the DNS A records for `rm-consultants.asia` and `www.rm-consultants.asia` at the Droplet. If the Droplet still runs the previous Node.js version of the site, the setup script reminds you to stop it to free its memory: `pm2 delete all && pm2 save && pm2 unstartup systemd`.

### Why a deploy can't break the live site

| Safeguard | How |
|-----------|-----|
| Keys file checked | `deploy/check-keys.sh` runs on your computer and again on the server, before nginx reads the file. Only the three `set` lines with plain characters are allowed, so typos, stray quotes or injected nginx directives are refused and nothing changes on the server. |
| Configs tested first | Every nginx config is tested with `nginx -t` before it is used; `/etc/nginx` is backed up first (`/root/nginx-backups/`, last 10 kept). |
| Automatic rollback | If any step fails, or the homepage doesn't answer afterwards, the previous nginx setup and the previous copy of the site are restored. |
| Form isolated | Errors in the contact handler, including Brevo being down (10-second limit), only affect `/api/contact`. If nginx's JavaScript module can't be installed, the site still goes live without the form. |
| Form hardened | Only JSON posts from the site itself; strict email check; line breaks stripped from single-line fields (no email-header injection); everything HTML-escaped; size limits; honeypot field against bots; at most 5 submissions a minute per visitor. |

## Project layout

| Path | Contents |
|------|----------|
| `app/(site)/` | Public pages |
| `app/sitemap.ts`, `app/robots.ts` | Built once at build time |
| `components/preview3/` | The site's components (folder name is historical) |
| `lib/` | Content data, image loader, helpers |
| `public/` | Photos, report covers (`uploads/`), brand assets |
| `deploy/` | Deploy script, server setup, nginx config, contact-form handler and keys |
| `scripts/` | Build steps (image resizing, Windows export fix) and `make-readme-images.mjs` (the images in this README) |
| `.github/` | README banner, deployment diagram and page screenshots |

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

<p align="center">
  <img src="public/assets/rmcl-logo.png" alt="RMCL" width="180"><br>
  © Research and Management Consultants Ltd
</p>
