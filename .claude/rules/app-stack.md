# App Stack (source of truth — wins over any other rule file)

This is the **Edara school-results app**: an Arabic-first admin portal and school portal. It is not an e-commerce store. Where another rule file mentions shadcn, Hugeicons, `i18next`, `features/`, `@/`, products, carts, payments or SEO, **this file overrides it**.

## Structure
```
src/
  app/             # providers, router, query client, route error boundary
  lib/             # api client, auth token store, i18n, forms, hooks, format helpers
  ui/              # the app's own primitives (Button, Dialog, DataTable, Field…) — shared by both portals
  portals/
    admin/         # api/  auth/  layout/  screens/<screen>/  routes.tsx  admin.i18n.ts
    school/        # api/  auth/  layout/  components/  screens/<screen>/  routes.tsx  school.i18n.ts
  styles/          # index.css, theme.css (tokens)
```
- Dependency direction: `portals/<x>/screens → portals/<x>/api, layout, components → ui → lib`. **Admin and school never import from each other.** Code needed by both moves to `ui/` or `lib/` (second-use rule).
- A screen folder holds its screen, its sub-components, its hooks, and its `<screen>.i18n.ts`.

## Fixed choices
| Topic | Choice |
|---|---|
| UI primitives | Own `src/ui/*` (not shadcn). Reuse before building; extend via props/slots. |
| Icons | `lucide-react` through `~/ui/icon.tsx` only. |
| i18n | `useDict(dict)` with per-screen `*.i18n.ts` dictionaries (`ar` + `en`, identical shape, enforced by the `Dict<T>` type). No `i18next`. |
| Path alias | `~/` (e.g. `~/lib/format`). Never `../../` beyond one level up. |
| Server data | TanStack Query, one hook per resource, in `portals/<x>/api/`. |
| Forms | React Hook Form + Zod. |
| Auth tokens | Stay in `localStorage` for now (decision; needs backend support for cookies). Do not spread storage access beyond `lib/auth/token-store.ts`. |

## Print screens (exemption)
Printed official documents (student extract, enrollment statement) may use hex colors, inline `style`, and their own CSS strings, because paper output does not follow the app theme. Keep that CSS in one module per document, never in app screens.

## Rules that do not apply here
`payment.md`, `seo.md` (no public indexable pages), `mock-data.md` (unless a mock mode is used, see `docs/temporary-mock-mode.md`), and the e-commerce sections of the other files.

## Size limits stay strict
Component ≤ 150 lines · hook/util/service ≤ 100 · function ≤ 30. **Exempt: i18n dictionaries and pure type files are data, but split them by resource once over ~250 lines.**
