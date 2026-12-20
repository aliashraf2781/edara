# Workflow (how Claude works in this repo)

> **Applies to this app only as amended by [app-stack](app-stack.md)** (own `src/ui`, lucide, `useDict`, `portals/`, `~/` alias, not e-commerce).

## Before coding
1. Look for existing components/hooks/utils to reuse (DRY). Say what you reuse.
2. For anything non-trivial, state the file split in 2–4 lines first (which files, which responsibility).

## While coding
- Small, focused edits. Match the surrounding style. Don't refactor unrelated code.
- If a file will pass its size limit, split it **in the same change**.
- Prefer editing existing files; create a new file only for a new responsibility.

## Before finishing
- Run `npm run lint`, `npm run check:size` and `npm run build` (`tsc -b`); fix all errors.
- Self-check: ≤ size limits · no duplication · no N+1 / waterfalls ([data-fetching](data-fetching.md)) · no `any` · tokens not raw colors · logical RTL classes · loading/empty/error handled · accessible · no hard-coded text (`ar` + `en` keys added) · no secrets/unsafe HTML, input validated · pending/error/empty UX covered · heavy parts lazy-loaded, no needless re-renders.
- Report briefly: what changed, which files, anything skipped.

## Don't
- Don't hand-edit `components/ui/*`, `node_modules`, `dist`.
- Don't add a dependency without a clear reason; check if shadcn/Tailwind/existing libs already cover it.
- Don't commit or push unless asked.

## E-commerce additions
- **Pick the skill**: new screen → `new-page` (+ `add-seo` if public) · money/checkout → `new-payment-flow` · select/filter/card/price → `new-shared-field` · no backend yet → `add-mock-data` · text → `add-translation` · finish → `rules-review`.
- **Plan line for UI work**: name the shared components you reuse (`Price`, `SelectField`, `FilterPanel`, `ProductCard`…). If you'd write a second version of one, extend the first instead.
- **Extra self-check**: SEO (metas, canonical, robots/`noindex`, schema, `<h1>`, prerender listed) · payment safety (no card data, server-owned totals, idempotency) · mock data typed + swappable · 375px RTL **and** LTR checked · no AI slop (filler copy, fake claims, emoji icons, speculative abstraction).
- **Ask before** adding a prerender/SSR tool, MSW, a payment SDK, or any dependency; or changing the "no language in URL" rule.
- In the final report, state honestly what was **not** verified (e.g. "prerender not configured yet, so SEO tags are client-only").
