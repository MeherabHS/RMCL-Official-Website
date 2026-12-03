# Technical Debt Refactoring Plan

## Overview

Refactor the RMCL Website codebase to eliminate mixed JS/TS inconsistency, remove the dangerous Mongo catch-all API, and clean up unused hooks. **Shadcn UI components are kept as scaffolding for future use.**

## Revised Scope

- ✅ Remove dangerous Mongo catch-all API route
- ✅ Convert all active `.js`/`.jsx` files to `.ts`/`.tsx`
- ✅ Remove unused hooks
- ✅ Clean up related dependencies (mongodb, uuid)
- ❌ ~~Remove unused shadcn components~~ (kept for future use)
- ❌ ~~Remove unused Radix dependencies~~ (kept for future use)
- ❌ ~~Enable strict mode~~ (deferred)
- ❌ ~~Consolidate duplicate content sources~~ (deferred)

---

## Current State Analysis

### Mixed JS/TS Files Identified

| File | Type | Notes |
|------|------|-------|
| `app/team/page.js` | JS (569 lines) | Large client component with team data |
| `app/template.js` | JS | Simple wrapper, trivial to convert |
| `app/api/[[...path]]/route.js` | JS | Mongo catch-all API — candidate for removal |
| `lib/utils.js` | JS | `cn()` utility — trivial to convert |
| `hooks/use-toast.js` | JS | **Unused** — not imported anywhere in app |
| `components/ui/about-us-section.jsx` | JSX | Active component, 363 lines |
| `components/ui/*.jsx` (35+ files) | JSX | Mostly shadcn primitives, many unused |

### Unused shadcn/UI Components

Based on import analysis, the following `components/ui/*.jsx` files are **never imported** by any page or active component:

- `accordion.jsx`
- `alert-dialog.jsx` (only self-references button)
- `alert.jsx`
- `aspect-ratio.jsx`
- `avatar.jsx`
- `badge.jsx`
- `breadcrumb.jsx`
- `calendar.jsx`
- `carousel.jsx`
- `chart.jsx`
- `checkbox.jsx`
- `collapsible.jsx`
- `command.jsx`
- `context-menu.jsx`
- `drawer.jsx`
- `dropdown-menu.jsx`
- `form.jsx`
- `hover-card.jsx`
- `input-otp.jsx`
- `input.jsx` (only used by sidebar.jsx which is itself unused)
- `label.jsx`
- `menubar.jsx`
- `navigation-menu.jsx`
- `pagination.jsx`
- `popover.jsx`
- `progress.jsx`
- `radio-group.jsx`
- `resizable.jsx`
- `scroll-area.jsx`
- `select.jsx`
- `separator.jsx` (only used by sidebar.jsx)
- `sheet.jsx` (only used by sidebar.jsx)
- `sidebar.jsx`
- `skeleton.jsx` (only used by sidebar.jsx)
- `slider.jsx`
- `sonner.jsx`
- `switch.jsx`
- `table.jsx`
- `tabs.jsx`
- `textarea.jsx`
- `toast.jsx`
- `toaster.jsx`
- `toggle-group.jsx`
- `toggle.jsx`
- `tooltip.jsx` (only used by sidebar.jsx)

**Actively used UI components:**
- `about-us-section.jsx` — used on homepage
- `button.jsx` — used by other components
- `card.jsx` — likely used in detail pages
- `contact-page.tsx` — used by `app/contact/page.tsx`
- `data-analytics-detail-page.tsx` — used by service page
- `dialog.jsx` — used by command.jsx (but command is unused)
- `digital-transformation-ict-solutions-detail-page.tsx` — used by service page
- `insight-detail-page.tsx` — used by insights route
- `monitoring-evaluation-detail-page.tsx` — used by service page
- `policy-development-strategic-advisory-detail-page.tsx` — used by service page
- `research-service-detail-page.tsx` — used by service page
- `service-detail-page.tsx` — used by dynamic service route
- `service-line-detail-page.tsx` — used by service-lines route
- `stat-counter.tsx` — used by hero + about sections
- `technical-assistance-pm-detail-page.tsx` — used by service page
- `training-capacity-detail-page.tsx` — used by service page

### Unused Dependencies (package.json)

These npm packages correspond to unused UI components:

| Package | Used By |
|---------|---------|
| `@radix-ui/react-accordion` | accordion.jsx (unused) |
| `@radix-ui/react-alert-dialog` | alert-dialog.jsx (unused) |
| `@radix-ui/react-aspect-ratio` | aspect-ratio.jsx (unused) |
| `@radix-ui/react-avatar` | avatar.jsx (unused) |
| `@radix-ui/react-checkbox` | checkbox.jsx (unused) |
| `@radix-ui/react-collapsible` | collapsible.jsx (unused) |
| `@radix-ui/react-context-menu` | context-menu.jsx (unused) |
| `@radix-ui/react-dropdown-menu` | dropdown-menu.jsx (unused) |
| `@radix-ui/react-hover-card` | hover-card.jsx (unused) |
| `@radix-ui/react-label` | label.jsx (unused) |
| `@radix-ui/react-menubar` | menubar.jsx (unused) |
| `@radix-ui/react-navigation-menu` | navigation-menu.jsx (unused) |
| `@radix-ui/react-popover` | popover.jsx (unused) |
| `@radix-ui/react-progress` | progress.jsx (unused) |
| `@radix-ui/react-radio-group` | radio-group.jsx (unused) |
| `@radix-ui/react-scroll-area` | scroll-area.jsx (unused) |
| `@radix-ui/react-select` | select.jsx (unused) |
| `@radix-ui/react-separator` | separator.jsx (unused) |
| `@radix-ui/react-slider` | slider.jsx (unused) |
| `@radix-ui/react-switch` | switch.jsx (unused) |
| `@radix-ui/react-tabs` | tabs.jsx (unused) |
| `@radix-ui/react-toast` | toast.jsx (unused) |
| `@radix-ui/react-toggle` | toggle.jsx (unused) |
| `@radix-ui/react-toggle-group` | toggle-group.jsx (unused) |
| `@radix-ui/react-tooltip` | tooltip.jsx (unused) |
| `@hookform/resolvers` | form.jsx (unused) |
| `@tanstack/react-table` | table.jsx (unused) |
| `axios` | not imported anywhere |
| `cmdk` | command.jsx (unused) |
| `date-fns` | calendar.jsx (unused) |
| `embla-carousel-react` | carousel.jsx (unused) |
| `input-otp` | input-otp.jsx (unused) |
| `mongodb` | catch-all API (candidate for removal) |
| `next-themes` | not imported in active pages |
| `react-day-picker` | calendar.jsx (unused) |
| `react-hook-form` | form.jsx (unused) |
| `react-resizable-panels` | resizable.jsx (unused) |
| `recharts` | chart.jsx (unused) |
| `sonner` | sonner.jsx (unused) |
| `uuid` | catch-all API only |
| `vaul` | drawer.jsx (unused) |

### Hooks

| Hook | Status |
|------|--------|
| `hooks/use-toast.js` | **Unused** — no imports found in any page or component |
| `hooks/use-mobile.tsx` | Only used by `sidebar.jsx` which is itself unused |

### Security Concern: Mongo Catch-All API

`app/api/[[...path]]/route.js` exposes:
- Unauthenticated read/write to MongoDB
- Wide-open CORS (`*` by default)
- No rate limiting
- Exports ALL HTTP methods (GET, POST, PUT, DELETE, PATCH)

---

## Refactoring Phases

### Phase 1: Convert Active .js/.jsx Files to .ts/.tsx

Convert files that are actively used in the application:

1. **`lib/utils.js`** → `lib/utils.ts` — Add type annotations to `cn()`
2. **`app/template.js`** → `app/template.tsx` — Add `ReactNode` typing for children
3. **`app/team/page.js`** → `app/team/page.tsx` — Add interfaces for team member data, props
4. **`components/ui/about-us-section.jsx`** → `components/ui/about-us-section.tsx` — Type props, state, tile data
5. **`components/ui/button.jsx`** → `components/ui/button.tsx` — Type variants and props
6. **`components/ui/card.jsx`** → `components/ui/card.tsx` — Type props
7. **`components/ui/dialog.jsx`** → `components/ui/dialog.tsx` — Only if kept (check if used by active components)

### Phase 2: Remove Unused shadcn/UI Components

Delete all `.jsx` files in `components/ui/` that have no active imports:

```
accordion.jsx, alert-dialog.jsx, alert.jsx, aspect-ratio.jsx, avatar.jsx,
badge.jsx, breadcrumb.jsx, calendar.jsx, carousel.jsx, chart.jsx,
checkbox.jsx, collapsible.jsx, command.jsx, context-menu.jsx, dialog.jsx,
drawer.jsx, dropdown-menu.jsx, form.jsx, hover-card.jsx, input-otp.jsx,
input.jsx, label.jsx, menubar.jsx, navigation-menu.jsx, pagination.jsx,
popover.jsx, progress.jsx, radio-group.jsx, resizable.jsx, scroll-area.jsx,
select.jsx, separator.jsx, sheet.jsx, sidebar.jsx, skeleton.jsx,
slider.jsx, sonner.jsx, switch.jsx, table.jsx, tabs.jsx, textarea.jsx,
toast.jsx, toaster.jsx, toggle-group.jsx, toggle.jsx, tooltip.jsx
```

> **Note:** Before deleting `dialog.jsx` and `button.jsx`, verify they are not imported by any active detail-page component.

### Phase 3: Remove Unused Dependencies from package.json

Remove all Radix packages for deleted components, plus:
- `@hookform/resolvers`, `react-hook-form`, `zod` (form validation — unused)
- `@tanstack/react-table` (unused)
- `axios` (unused)
- `cmdk` (unused)
- `date-fns`, `react-day-picker` (calendar — unused)
- `embla-carousel-react` (carousel — unused)
- `input-otp` (unused)
- `mongodb`, `uuid` (API route — if removed)
- `next-themes` (unused)
- `react-resizable-panels` (unused)
- `recharts` (unused)
- `sonner` (unused)
- `vaul` (unused)

**Keep:** `@radix-ui/react-dialog` and `@radix-ui/react-slot` if used by active button/dialog components.

### Phase 4: Harden or Remove the Mongo Catch-All API

**Recommended: Remove entirely.**

The site is a static marketing site. The catch-all API (`app/api/[[...path]]/route.js`) provides no value to the frontend and poses security risk. The contact form already has its own dedicated route at `app/api/contact/route.ts`.

- Delete `app/api/[[...path]]/route.js`
- Remove `serverExternalPackages: ['mongoose']` from `next.config.js`
- Remove `mongodb` and `uuid` from `package.json`

### Phase 5: Enable TypeScript Strict Mode Incrementally

Update `tsconfig.json`:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true
  }
}
```

Fix resulting type errors across converted files. This ensures long-term type safety.

### Phase 6: Consolidate Duplicate Content Sources

The about section tiles in `components/ui/about-us-section.tsx` are hardcoded but should derive from `lib/services-data.ts`:

- Extract a shared `PRACTICE_AREAS` array from `lib/services-data.ts`
- Import it in both `about-us-section.tsx` and anywhere else that lists practice areas
- This prevents drift between the about section and actual service pages

### Phase 7: Clean Up Hooks

- Delete `hooks/use-toast.js` — unused
- Delete `hooks/use-mobile.tsx` — only used by `sidebar.jsx` which is being removed
- Remove the `hooks/` directory if empty after cleanup

### Phase 8: Verify Build and Tests

- Run `npm run build` to confirm no import errors or type failures
- Run `npm run test` (Playwright) to verify E2E flows still pass
- Run `npm run lint` to catch any remaining issues

---

## Dependency Graph (What Stays)

```mermaid
graph TD
    A[app/layout.tsx] --> B[components/blocks/navigation.tsx]
    A --> C[components/blocks/footer.tsx]
    A --> D[components/blocks/go-to-top-button.tsx]
    A --> E[components/blocks/perf-error-filter.tsx]

    F[app/page.tsx] --> G[components/blocks/hero-section.tsx]
    F --> H[components/blocks/services-section.tsx]
    F --> I[components/ui/about-us-section.tsx]
    F --> J[components/blocks/insights-section.tsx]

    G --> K[components/ui/stat-counter.tsx]
    I --> K

    L[app/services/slug/page.tsx] --> M[components/ui/service-detail-page.tsx]
    N[app/insights/slug/page.tsx] --> O[components/ui/insight-detail-page.tsx]
    P[app/contact/page.tsx] --> Q[components/ui/contact-page.tsx]
    R[app/service-lines/slug/page.tsx] --> S[components/ui/service-line-detail-page.tsx]

    T[Static service pages] --> U[Service detail page components]

    G --> V[lib/stats-data.ts]
    G --> W[lib/partners-data.ts]
    H --> X[lib/homepage-services-data.ts]
    J --> Y[lib/insights-data.ts]
    L --> Z[lib/services-data.ts]
```

---

## Risk Mitigation

| Risk | Mitigation |
|------|-----------|
| Deleting a component that IS actually used | Run `build` after each phase; grep imports before deletion |
| Breaking shadcn regeneration | Keep `components.json` — can always re-add components via `npx shadcn@latest add` |
| Strict mode causing too many errors | Enable strict incrementally with `// @ts-expect-error` for known safe patterns initially |
| Removing API route that external system depends on | Confirm no external consumers exist; the site is self-contained |

---

## Execution Order

1. Phase 4 first (remove dangerous API route — quick security win)
2. Phase 2 + Phase 3 together (remove unused files + deps — biggest cleanup)
3. Phase 7 (remove unused hooks)
4. Phase 1 (convert remaining JS to TS)
5. Phase 6 (consolidate content sources)
6. Phase 5 (enable strict mode)
7. Phase 8 (verify everything)
