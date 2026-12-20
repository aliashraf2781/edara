# Performance

> **Applies to this app only as amended by [app-stack](app-stack.md)** (own `src/ui`, lucide, `useDict`, `portals/`, `~/` alias, not e-commerce).

Measure before optimizing. Write simple code first, then fix real bottlenecks.

## Loading
- **Route-level code splitting**: `React.lazy` + `Suspense` per page. Heavy widgets (charts, code highlighter `shiki`, calendar, carousel) are lazy-loaded too.
- Import only what you use: named imports from `lucide-react`, no whole-library imports; no barrel files that pull in unused code inside `components/ui`.
- Think before adding a dependency — check its bundle cost. Prefer what is already installed.
- Images: modern formats (webp/avif/svg), explicit `width`/`height`, `loading="lazy"` below the fold, sized to display size.
- Fonts: only the weights/subsets actually used (Cairo `arabic`+`latin`, Roboto `latin`), `font-display: swap`.

## Rendering
- React Compiler is on → **don't** sprinkle `useMemo`/`useCallback`/`memo`. Add them only after profiling shows a need.
- Keep state **local and low**; don't lift it higher than needed. Split components so a state change re-renders as little as possible.
- Stable `key`s. **Virtualize** or paginate lists/tables over ~100 rows.
- No work in render: no sorting/filtering big arrays inline each render without need; no creating heavy objects in JSX.
- Avoid `useEffect` for derived state — compute during render.

## Data
- TanStack Query for all server data: set sensible `staleTime`, share query keys, **dedupe** requests, and `select` only the data a component needs.
- Paginate/filter on the server for large datasets. Prefetch the next page or likely route on hover/intent.
- Debounce search inputs (`use-debounce`, ~300ms). Cancel stale requests.
- Optimistic updates only where failure is safe and reversible (never for payments).

## Budgets (check on `npm run build`)
- Initial JS (gzipped) ≲ 200 KB; any single lazy chunk ≲ 100 KB. Over budget → split or drop a dependency.
- Core Web Vitals targets: LCP < 2.5s, INP < 200ms, CLS < 0.1.

## Don't
- No premature optimization or micro-tuning that hurts readability.
- No large JSON/assets inlined in the bundle; no unthrottled scroll/resize listeners.

## E-commerce additions (baseline: mid-range Android on 3G/4G)
- **LCP is the hero/product image.** Eager-load it with `fetchpriority="high"`, never lazy; preload only that one. Everything below the fold is lazy.
- Reserve space for every image/banner/price/skeleton (`aspect-ratio`) → CLS < 0.1. Skeletons match the final card layout.
- Product grids: paginate server-side (12–24 per page) or "load more" with a paginated fallback; virtualize only past ~100 rendered items. Prefetch a product page on card intent (hover/touchstart/in-view), not for all cards.
- Images: responsive `srcset`/`sizes`, WebP/AVIF, thumbnails ≤ 30 KB, gallery loads other images on demand.
- Search: debounce ~300 ms, cancel stale requests, cache by normalized query; autosuggest returns ≤ 8 items.
- Lazy-load per route **and** per heavy widget: payment SDK (payment step only), carousel, charts, map, reviews (when scrolled near), recommendations.
- Third-party scripts never block render (`async`/`defer`/idle load) and count toward the 200 KB budget.
- Cache: product/category lists get a sensible `staleTime`; price/stock on cart and checkout are fetched fresh (`staleTime: 0`) — a stale price is a bug.
- Cart quantity changes may be optimistic; **payments never are**.
- Check `npm run build` output against budgets whenever a dependency or page is added.
- SEO ranking depends on these numbers too: see [seo](seo.md).
