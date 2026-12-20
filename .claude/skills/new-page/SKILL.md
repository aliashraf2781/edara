---
name: new-page
description: Add a route-level page that is lazy-loaded, language-neutral in the URL, and only composes feature components. Use when the user asks for a new screen, page, or route.
---

# New Page

Read `.claude/rules/architecture.md`, `ux.md`, `performance.md`, `localization.md`.

## Steps
1. Create `src/pages/<name>-page.tsx` as a **thin composition**: layout + feature components. No business logic, no big JSX (≤ 80 lines).
2. Register the route with `React.lazy` + `Suspense` (fallback = page `Skeleton`).
3. Path is a fixed English slug (`/invoices`) — **no locale prefix/param, never translated**.
4. Page title and breadcrumbs come from `t()`; set the document title.
5. Cover loading, empty, error. Wrap with the app `ErrorBoundary`.
6. Add the nav item (label via `labelKey`) if the page is in the menu.
7. Guard with auth in the UI for UX only; the server enforces permissions.

## Done when
Lazy-loaded · mobile + RTL checked · no hard-coded text.

## E-commerce additions
8. **Public or private?** Public (home, category, product, static) → follow `add-seo` (`<Seo />`, schema, sitemap, prerender list). Private (cart, checkout, account, orders, payment result) → `noindex`.
9. Unknown slug/id → real "not found" state that maps to a 404 status when prerendered; never a blank page.
10. Listing pages: filters/sort/page live in the URL via `useUrlFilters`; reuse `FilterPanel`, `SelectField`, `ProductCard`, pagination (`new-shared-field`).
11. Mobile first: design at 375px RTL, then scale; check LTR ([responsive-and-direction](../../rules/responsive-and-direction.md)).
12. No backend yet → `add-mock-data`.
