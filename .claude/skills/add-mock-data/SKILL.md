---
name: add-mock-data
description: Create typed, realistic, swappable mock data and a mock service for a feature (products, cart, orders, payments) before the backend exists. Use when the user asks for mock/fake/sample/demo data, fixtures, or a UI that needs data with no API yet.
---

# Add Mock Data

Read `.claude/rules/mock-data.md`.

## Steps
1. **Schema first**: the response Zod schema and inferred type must already exist (`new-api-resource`). Mocks conform to it.
2. **Fixtures** `features/<f>/mocks/<resource>.data.ts`: small typed arrays + a tiny factory for bulk lists. Fixed values only (no `Math.random`/`Date.now`). Cover the edge-case list in the rule: long AR/EN names, mixed-direction names, no image, free/sale prices, every stock and order status, empty/one/many/last-partial pages.
3. **Handlers** `mocks/<resource>.handlers.ts`: same signature as the real service; implement pagination, sort, filter, search (use the shared Arabic-normalizing search helper); simulate latency from a named constant; deterministic error triggers (special id/param).
4. **Switch** inside the service: `env.VITE_USE_MOCKS ? import('../mocks/...') : apiClient…`. Add `VITE_USE_MOCKS` to `lib/env.ts` (Zod, default false) and `.env.example`. Components/hooks stay untouched.
5. **Parse mock output through the real Zod schema** in the handler so drift fails loudly.
6. **Assets**: local placeholders in `public/mock/` (small WebP/SVG). Fake but plausible names/emails (`example.com`); no real people, brands or card numbers.
7. Mutations update an in-memory store so flows work end to end; reset on reload.

## Done when
Swapping to the real API = changing the env flag only · mocks aren't imported outside services · each file ≤ 100 lines · loading, empty and error states are all reachable in the browser.
