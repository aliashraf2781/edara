# Architecture

> **Applies to this app only as amended by [app-stack](app-stack.md)** (own `src/ui`, lucide, `useDict`, `portals/`, `~/` alias, not e-commerce).

Organize **by feature**, share only what is truly shared.

```
src/
  app/             # app wiring only: providers.tsx, router.tsx, app.tsx
  components/
    ui/            # shadcn primitives — generated, do NOT edit by hand
    common/        # app-wide reusable components (ErrorFallback, LanguageSwitcher…)
    layout/        # app shell, navigation
  features/
    <feature>/     # e.g. invoices, accounts, reports
      components/  # components used only by this feature
      hooks/       # feature logic (use-invoices.ts)
      services/    # API calls (invoices.service.ts)
      schemas/     # Zod schemas + inferred types
      types.ts
      index.ts     # public API of the feature
  hooks/           # generic hooks (use-mobile, use-debounce)
  lib/             # pure helpers (utils.ts, format-currency.ts, dates.ts)
  constants/       # shared constants, enums, routes
  pages/           # thin route-level screens that compose feature components
```

## Dependency direction (never reverse)
`pages → features → components/common → components/ui → lib`

- A feature must **not** import from another feature's internals — only via its `index.ts`.
- `components/ui` imports nothing from the app.
- Move code to `common/` / `lib/` only when a **second** feature needs it.

## Data flow
- Server data: **TanStack Query** (hook per resource). Never `fetch` inside a component.
- Forms: **React Hook Form + Zod** (`zodResolver`). Schema lives in `schemas/`, type is `z.infer`.
- Local UI state: `useState`. Avoid global state unless 3+ distant components need it.
- Derived values are computed, not stored in state.

## Pages
A page file only composes: layout + feature components + hooks. No business logic, no big JSX.

## E-commerce feature map
Suggested slices (create each only when first needed): `catalog` (products, categories, search, filters) · `cart` · `checkout` · `payments` · `orders` · `account` · `wishlist` · `reviews` · `content` (static/legal pages).
- Shared cross-feature UI (`Price`, `ProductCard`, `SelectField`, `FilterPanel`, `Seo`, `QuantityStepper`) lives in `components/common` — see [reusable-components](reusable-components.md).
- Cart is the one allowed global client state (header badge + drawer + checkout). Server stays source of truth; the client store holds only the cart id and optimistic UI for non-payment edits.
- Pure SEO builders in `lib/seo/` ([seo](seo.md)). Mocks in each feature's `mocks/` ([mock-data](mock-data.md)). Provider adapters in `features/payments/` ([payment](payment.md)).
- URL is the source of truth for filters/sort/page/search (`useUrlFilters`), so links are shareable and the back button works.
- Public product/category URLs use slugs, not ids; route params are validated with Zod before use.
