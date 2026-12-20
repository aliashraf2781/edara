---
name: add-seo
description: Add metas, canonical, Open Graph, robots directives, JSON-LD schema, sitemap and robots.txt entries for a page. Use for any public page (home, category, product, static) or when the user mentions SEO, meta tags, schema, structured data, robots, sitemap, or social previews.
---

# Add SEO

Read `.claude/rules/seo.md` first (SPA limits, language-vs-SEO conflict, edge cases).

## Steps
1. **Classify the page**: public-indexable (product, category, home, static) or private (cart, checkout, account, orders, payment result, login, 404 → `noindex,nofollow`).
2. **Reuse the layer**: check `src/lib/seo/` and `components/common/seo.tsx`. Create them only if missing (build-meta, site constants, schema builders), each file ≤ 100 lines.
3. **Metas** via `<Seo />` only — never hand-written `<meta>`/`document.title`:
   - unique title (50–60) and description (120–160) from `t()` / `localize()` keys (add `ar` + `en` with `add-translation`)
   - canonical = clean absolute URL (no filters/sort/tracking params)
   - OG + Twitter, absolute 1200×630 image
   - `noindex` prop for private pages and filter/sort/search combinations
4. **Schema**: add or reuse a pure builder in `lib/seo/schema/` (`Product`+`Offer`, `BreadcrumbList`, `ItemList`, `Organization`, `WebSite`, `FAQPage`). Data must match what is visible on the page. Price from the same minor-units helper as the UI. Serialize with `JSON.stringify` and escape `<`.
5. **Crawlable HTML**: one `<h1>`, semantic landmarks, links are `<Link href>`, images have translated `alt` + dimensions, LCP image eager with `fetchpriority="high"`.
6. **Indexing files**: update `public/robots.txt` (disallow private paths, `Sitemap:` line) and the sitemap generator source for new indexable routes. Never robots-block a page you want de-indexed with `noindex` (crawler must see the tag).
7. **Prerender check**: confirm this route is in the prerender/SSG list. If prerendering isn't set up yet, say so in the report — don't claim SEO is done.
8. **Edge cases**: unknown slug → real 404; discontinued product → 301 or `Discontinued` availability; paginated URLs self-canonical; variants share one canonical.

## Verify
- View the prerendered/served HTML source (not DevTools DOM) for title, description, canonical, OG, JSON-LD.
- JSON-LD parses; compare with Google Rich Results / Schema validator when online.
- No `hreflang` emitted (URLs carry no language).

## Never
Fake ratings/reviews in schema · duplicate titles · hidden text · crawler-only content · setting metas only after a client fetch on a public page without a prerendered fallback.
