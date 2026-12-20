# SEO, Metas, Schema, Robots

The app is a **client-rendered SPA** (Vite). Crawlers and link previews (WhatsApp, Facebook, X) do **not** reliably run our JS. Every rule below exists because of that.

## Reality check (decide once, before building catalog pages)
- Public, indexable pages (home, category, product, brand, static/legal pages) **must ship real HTML** to crawlers: prerender/SSG them at build time (or SSR). A pure SPA shell is not acceptable for them.
- Private pages (cart, checkout, account, orders, payment result) are **never indexed** and need no prerender.
- Don't add a prerender/SSR dependency without asking; until it exists, still build metas/schema through the single seo layer below so switching is a one-file change.

## One SEO layer (DRY)
```
src/lib/seo/
  site.ts          # SITE_URL, site name, default OG image, social handles (constants)
  build-meta.ts    # pure: page data → { title, description, canonical, robots, og, twitter }
  schema/          # pure JSON-LD builders: product.ts, breadcrumb.ts, organization.ts, website.ts, item-list.ts
src/components/common/seo.tsx   # <Seo /> renders <title>/<meta>/<link>/<script type="application/ld+json">
```
- Pages call `<Seo />` (or `usePageSeo`) — **never** write `<meta>` or `document.title` by hand elsewhere. This replaces ad-hoc `useDocumentTitle` for public pages.
- Builders are pure and typed; schema output is validated by a Zod schema in dev/tests.

## Metas — every public page has
- `<title>` 50–60 chars: `Page · Site`. Unique per URL. Product: name + key attribute.
- `meta description` 120–160 chars, unique, written for humans, from translated keys.
- `link rel="canonical"` = absolute `https://` URL, **no** query params for filters/sort/tracking, no trailing-slash variants.
- Open Graph: `og:title og:description og:image og:url og:type og:site_name og:locale`. Twitter: `summary_large_image`.
- OG image: absolute URL, 1200×630, ≤ 300 KB, has `alt`. Product pages use the product image.
- `viewport`, `theme-color`, `color-scheme`, `<html lang dir>` (set once by `use-direction.ts`).
- `og:locale` follows the active language (`ar_EG` / `en_US`).

## Language vs SEO (conflict with localization rule)
URLs carry **no** language ([localization](localization.md)), so one URL serves one language per crawl.
- Crawlers get the **default language (`ar`)**: prerendered HTML is `ar`.
- **Do not emit `hreflang`** — it needs a distinct URL per language and would be wrong here.
- If English indexing becomes a business requirement, stop and ask: it needs locale URLs, which changes the localization rule.

## robots
- `public/robots.txt` (static, committed). Allow public pages; `Disallow:` `/cart`, `/checkout`, `/account`, `/orders`, `/payment`, `/search?`-style internal result URLs, `/api/`. Add `Sitemap: https://…/sitemap.xml`.
- robots.txt is **not** security and does **not** de-index. To keep a page out of Google use `<meta name="robots" content="noindex,nofollow">` (emitted by `<Seo noindex />`) and **allow** crawling so the tag can be seen.
- Private/utility pages: `noindex,nofollow` always (cart, checkout, account, order confirmation, 404, login).
- Staging/preview builds: `noindex` + `Disallow: /` via env — never let staging be indexed.

## Sitemap
- `sitemap.xml` generated at build from the same route/product source — never hand-maintained. Only canonical, indexable, 200 URLs. `lastmod` is real. Split at 50,000 URLs / 50 MB.
- Out-of-stock products stay in the sitemap (keep the URL); **deleted** ones return 404/410 and leave it.

## Structured data (JSON-LD)
Inject as `<script type="application/ld+json">` with `JSON.stringify(builder(data))` — escape `<` as `<` so product text can't break out of the tag. Never `dangerouslySetInnerHTML` with raw user text.
| Page | Schema |
|---|---|
| Every page | `Organization` + `WebSite` (with `SearchAction` if search exists) |
| Category / listing | `BreadcrumbList` + `ItemList` |
| Product | `Product` + `Offer` (`price` as decimal string, `priceCurrency`, `availability` URL, `itemCondition`) + `BreadcrumbList`; `aggregateRating`/`review` **only if real, visible on the page** |
| FAQ / policy | `FAQPage` only when the Q&A is visible |
- Schema must match what the user sees (price, stock, name). No fake ratings, no hidden data → penalty risk.
- Price in schema comes from the same minor-units → decimal helper as the UI.

## Page content & edge cases
- **One `<h1>` per page**; logical `h2/h3`. Semantic landmarks (`header nav main footer`).
- Internal links are real `<a href>` (router `<Link>`), never `onClick` navigation — crawlers follow `href`.
- Pagination: each page is a crawlable URL (`?page=2`), self-canonical, `noindex` beyond a sane depth is OK; no infinite scroll without a paginated fallback.
- Filters/sort/search produce `?query` URLs: canonical → the clean category URL; `noindex,follow` for combinations.
- Product variants (size/color): one canonical URL; variant picked by param is not a new indexable page unless it has unique content.
- Discontinued product: keep page + `Offer.availability = Discontinued` or 301 to the category; never a soft 404 (a 200 saying "not found").
- Real 404 status for unknown slugs (the prerender/host must return 404, not 200 + a "not found" UI).
- URL slugs: lowercase English/transliterated, hyphenated, stable (`/products/<slug>`); changing a slug needs a 301.
- Images: descriptive translated `alt`, `width`/`height`, `loading="lazy"` below the fold, **LCP image eager + `fetchpriority="high"`**, WebP/AVIF.
- Core Web Vitals are a ranking signal — follow [performance](performance.md) budgets.

## Don't
- No keyword stuffing, no duplicate titles/descriptions, no hidden text, no cloaking (crawler HTML ≠ user HTML).
- No SEO text inside images. No metas set only after a client fetch with no prerendered fallback on public pages.
