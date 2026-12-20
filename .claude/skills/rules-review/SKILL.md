---
name: rules-review
description: Audit recent changes against the project rules (size, DRY, reuse, styling, RTL/LTR, responsive, i18n, security, payment, SEO, mock data, UX, performance, no AI slop) and fix violations. Use before finishing any task, or when the user asks to review, check, or audit code.
---

# Rules Review

Review the changed files (or the path given). Fix what you find, then report briefly.

## Checklist
**Structure** — files within limits (component ≤150, hook/util ≤100, function ≤30) · feature boundaries respected · no duplicated logic/markup.
**Components** — shadcn reused · typed props · named export · logic in hooks · stable keys · no `any`.
**Styling** — Tailwind only · semantic tokens (no hex / `bg-blue-500`) · logical RTL classes (`ms/me/ps/pe/start/end`) · mobile-first · `cn()`.
**i18n** — no hard-coded text (incl. `aria-label`, `placeholder`, toasts, Zod) · `ar` and `en` keys match · no locale in URL · formatting via `Intl` helpers.
**Security** — no secrets · no `dangerouslySetInnerHTML`/`eval` · input validated with Zod · no sensitive data in URLs/logs/storage.
**UX** — loading/empty/error states · pending buttons disabled · destructive actions confirmed · labels & focus · contrast.
**Performance** — pages/heavy widgets lazy · no needless `useMemo`/`useEffect` · long lists paginated/virtualized · narrow imports.
**Reuse** — one component per concept (select, filter, price, card) · no copied/near-duplicate components · filters are config + `useUrlFilters` · shared piece extended, not forked.
**SEO** — public page uses `<Seo />` (title, description, canonical, OG) · private pages `noindex` · one `<h1>` · real `<a href>` links · JSON-LD matches visible data and is escaped · robots.txt/sitemap updated · prerender listed · no `hreflang` · LCP image eager.
**Payment** — no raw card data · totals/prices from server · `Idempotency-Key` + pending-disabled submit · result from server status, not URL · all states (paid/failed/requires_action/pending/price-changed/out-of-stock) have UI.
**Mock data** — typed + parsed by the real Zod schema · only the service imports mocks · covers edge cases (long AR/EN, empty, out of stock) · no random/real personal data.
**Responsive & direction** — verified 375px RTL and LTR + desktop · tap targets ≥ 40px · no horizontal scroll · directional icons flipped, logos/media not · `<bdi>` for mixed text.
**No AI slop** — no filler/fake copy, fake social proof, emoji icons, what-comments, speculative abstractions, dead code.

## Output
- Violations fixed (file → what).
- Violations left, with reason.
- Then run `npm run lint` and `npm run build` and report the result honestly.
