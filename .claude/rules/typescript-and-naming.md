# TypeScript & Naming

## TypeScript
- `strict` always. **No `any`** — use `unknown` + narrowing, or a real type.
- Infer types from Zod: `type Invoice = z.infer<typeof invoiceSchema>`. One source of truth.
- Use `type` for unions/aliases, `interface` for object shapes/props.
- Replace string/number flags with union types or `as const` objects (no magic strings).
- Return early to avoid deep nesting (max 2 levels of indentation in logic).
- Use path alias `~/` (e.g. `~/lib/format`), never `../../`.

## Naming
| Thing | Style | Example |
|---|---|---|
| Files / folders | kebab-case | `invoice-table.tsx`, `use-invoices.ts` |
| Components, types | PascalCase | `InvoiceTable`, `InvoiceStatus` |
| Variables, functions | camelCase | `totalAmount`, `formatCurrency` |
| Hooks | `use` prefix | `useInvoices` |
| Constants | UPPER_SNAKE | `MAX_UPLOAD_SIZE` |
| Booleans | `is/has/can/should` | `isLoading`, `hasError` |
| Handlers | `handle` (define) / `on` (prop) | `handleSubmit` / `onSubmit` |

Names say **what it is**, not how it works. `getUnpaidInvoices`, not `filterData2`.

## Money & dates (financial app)
- Never use floating-point for money math — store minor units (integers) or a decimal lib; format only at display.
- Dates via `date-fns`; store ISO strings.

## E-commerce domain
- One vocabulary: `Product`, `Variant`, `Category`, `CartItem`, `Cart`, `Order`, `OrderStatus`, `Money`. No synonyms (`item`, `goods`).
- `type Money = { amount: number; currency: string }` — `amount` is an **integer in minor units**. Props take `Money`, never a bare `number` price.
- Status/stock/payment states are string-literal unions or `as const` objects exported from the feature `types.ts`; `switch` over them is exhaustive (`satisfies never` in `default`).
- Route/search params are parsed with Zod into typed objects before use; never read `URLSearchParams` ad hoc in components.
- Ids are opaque strings.
