# Small, Reusable, Unified Components

> **Applies to this app only as amended by [app-stack](app-stack.md)** (own `src/ui`, lucide, `useDict`, `portals/`, `~/` alias, not e-commerce).

**One shape per concept, used everywhere.** A user must never see two different select menus, two product cards, or two price tags on the same site.

## The rule
Before writing UI, search for the concept in `components/common` and the feature. If it exists → use it (extend via a prop/slot). If it doesn't and the concept will appear **2+ times** → build the single shared version in `components/common` first, then use it.

## Canonical shared pieces (build once, reuse everywhere)
| Concept | One component | Notes |
|---|---|---|
| Dropdown choice (sort, size, country, quantity…) | `SelectField` | Wraps shadcn `Select`; props: `options: { value, labelKey }[]`, `value`, `onChange`, `placeholder`. Never hand-roll another select/`<select>`. |
| Filter control (category, brand, price range, rating, availability) | `FilterField` family driven by a **filter config** | Filters are data: `{ id, type: 'select'|'multi'|'range'|'toggle', labelKey, options }`. One `FilterPanel` renders any config. Adding a filter = adding config, not JSX. |
| Filter state | `useUrlFilters(config)` | Single hook syncing filters ↔ URL search params (shareable, back-button safe, validated by Zod). |
| Active filter chips + "clear all" | `ActiveFilters` | |
| Price | `Price` | Handles sale/compare-at, currency, `tabular-nums`, RTL. Only place that calls `formatCurrency` for UI. |
| Product card | `ProductCard` | Same card in grid, carousel, search, related, wishlist. Variants via props/slots, not copies. |
| Rating | `Rating` | |
| Quantity stepper | `QuantityStepper` | min/max/stock aware. |
| Status badge | `StatusBadge` | Order/payment/stock; text + icon, never color only. |
| Page section header, breadcrumb, pagination, empty/error/loading blocks | one each | Reuse `Empty`, `Alert`, `Skeleton`. |
| Form field (label + input + error) | `FormField` | RHF-bound wrapper over shadcn `Field`. |
| Confirm dialog | `ConfirmDialog` | `AlertDialog` wrapper for destructive actions. |

(Build each only when first needed; this table is the *naming and ownership* contract, not a to-do list.)

## Design of a reusable component
- **Data-driven over JSX-driven**: pass config/options arrays, not 12 children variants.
- **Controlled, dumb, typed**: `value` + `onChange` from the parent/hook; no data fetching, no routing, no business rules inside a `common` component.
- **Composition over flags**: > 2 boolean props → use slots (`children`, `header`, `actions`) or `cva` variants.
- **≤ 6 props**, `className` forwarded via `cn()`, native props extended.
- **Same behavior everywhere**: keyboard, focus, RTL, loading, disabled, error states are built into the shared piece once — fixing it fixes the whole site.
- **Small**: ≤ 150 lines; if a shared component grows, split into sub-components (`FilterPanel` → `FilterSection`, `FilterOptionList`).
- Tokens only: the visual identity changes in `index.css`, not by editing components.

## Anti-patterns (reject in review)
- Copy-pasting a component and tweaking it ("ProductCard2", "SmallSelect").
- A page-local `<select>`, local price formatting, or a local sort dropdown.
- A feature importing another feature's component internals → promote it to `common` (second-use rule) instead.
- A mega-component with a `type` prop switching entirely different UIs → make separate components sharing primitives.
- Premature generalization: a component with props nobody uses. Add a prop on the **second real need**.
