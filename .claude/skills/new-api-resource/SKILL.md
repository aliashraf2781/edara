---
name: new-api-resource
description: Create the data layer for a server resource - typed service, Zod response schema, and TanStack Query hooks. Use when the user asks to fetch, list, create, update, or delete data from an API.
---

# New API Resource

Read `.claude/rules/architecture.md`, `security.md`, `performance.md`.

## Steps
1. **Schema + type** in `features/<f>/schemas/<resource>.schema.ts`; type via `z.infer`.
2. **Service** `services/<resource>.service.ts`: plain async functions using the shared `lib/api-client.ts` (never raw `fetch` here). Parse the response with the Zod schema at the boundary.
   ```ts
   export const getInvoices = async (params: InvoiceFilters) =>
     invoiceListSchema.parse(await apiClient.get('/invoices', { params }))
   ```
3. **Query keys** in one object per feature: `invoiceKeys.list(filters)`, `invoiceKeys.detail(id)`.
4. **Hooks** `hooks/use-<resource>.ts`: `useInvoices`, `useInvoice`, `useCreateInvoice`… one hook per file if it grows past 100 lines.
   - Set `staleTime`; use `select` to return only what the UI needs.
   - Mutations invalidate the matching keys; no optimistic update for payments.
5. Services/hooks return data and error **keys** — no translated text.
6. Large lists: server-side pagination/filter; debounce search in the UI.

## Never
Fetch inside components · store tokens in storage · put sensitive data in URLs/logs.

## E-commerce additions
- Money fields are integer minor units + currency in the Zod schema; reject floats.
- Public catalog responses must include what SEO needs (slug, localized name/description, images with alt, availability, price, `updatedAt` for sitemap `lastmod`).
- Cart/price/stock/order queries: `staleTime: 0`. Catalog lists: longer `staleTime`. Payment mutations: no optimistic update, no auto-retry, send `Idempotency-Key` ([payment](../../rules/payment.md)).
- List endpoints take `page`, `sort`, and filter params that match `useUrlFilters` config 1:1.
- No backend yet → implement the real service signature, then `add-mock-data` behind `VITE_USE_MOCKS`.
