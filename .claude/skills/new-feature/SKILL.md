---
name: new-feature
description: Scaffold a new feature folder (components, hooks, services, schemas, types, locales) following the project architecture. Use when the user asks to add a new feature or domain such as invoices, accounts, or reports.
---

# New Feature

Read `.claude/rules/architecture.md` first. Argument: the feature name (kebab-case, plural domain noun).

## Steps
1. Check `src/features/` — if the feature exists, extend it instead of creating a new one.
2. Create only the folders that are needed now (no empty placeholders):
   ```
   src/features/<feature>/
     components/   hooks/   services/   schemas/   types.ts   index.ts
   ```
3. Add locale files `src/locales/ar/<feature>.json` and `src/locales/en/<feature>.json` with identical keys.
4. `index.ts` exports **only** the public API (page-level components, hooks others may use).
5. Build in this order, each via its own skill: `new-api-resource` → `new-component` / `new-form` → `new-page`.
6. Finish with `rules-review`.

## Checks
- No imports from other features' internals.
- Every file within its size limit.

## E-commerce additions
- Known slices: `catalog`, `cart`, `checkout`, `payments`, `orders`, `account`, `wishlist`, `reviews`, `content` ([architecture](../../rules/architecture.md)).
- Add `mocks/` only when there is no backend yet (`add-mock-data`).
- Public features also need SEO wiring (`add-seo`); money features follow `new-payment-flow`.
- UI shared by 2+ features goes to `components/common` via `new-shared-field` — don't import another feature's internals.
