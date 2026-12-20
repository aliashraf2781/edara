---
name: new-payment-flow
description: Build or change cart-to-payment flows - checkout steps, order creation, payment provider adapter, coupons, and payment result pages - safely. Use when the user asks for checkout, pay, payment method, coupon, order confirmation, or refund/cancel UI.
---

# New Payment Flow

Read `.claude/rules/payment.md`, `security.md`, `ux.md`, `mock-data.md` first.

## Stop and ask if
The task needs raw card fields, a secret key in the client, or the client computing the final charge.

## Steps
1. **Contract first**: Zod schemas in `features/checkout/schemas/` for address, shipping, order request (ids + quantities + coupon only), order status. Money = `{ amount (minor units int), currency }`.
2. **Services** (`create-order`, `get-order-status`, `apply-coupon`) via the shared api-client. `create-order` sends an `Idempotency-Key` generated once per checkout attempt.
3. **State machine hook** `use-checkout.ts`: union state `cart → address → shipping → payment → reviewing → processing → paid | failed | requires_action | pending`. Split into `use-checkout-steps` / `use-order-status` if > 100 lines.
4. **Provider adapter** in `features/payments/` behind a `PaymentProvider` interface; lazy-load the SDK on the payment step only. Only publishable keys, through `lib/env.ts`.
5. **Components** (one per step, ≤ 150 lines): reuse `Price`, `FormField`, `SelectField`, `StatusBadge`, `ConfirmDialog`. Order summary visible on every step; final button shows the amount.
6. **Result page**: success is read from the **server order status** (poll with backoff for `pending`/`processing`), never from the URL query. Clear the cart only after the server confirms.
7. **Mocks**: add every outcome (`paid`, `failed`, `requires_action`, `pending`, price-changed, out-of-stock, timeout, network-unknown) to the mock handlers so each branch is reachable.
8. **Text**: all copy via `add-translation`; error messages generic, translated, actionable.
9. Add `noindex` to every checkout/payment page (`add-seo`).

## Edge-case checklist (each handled in UI)
double-click / refresh / back after submit · network drop (check status by idempotency key before retry) · price or stock changed · coupon invalid/expired/min-not-met · declined / expired card / 3-DS cancel · tab closed after paying (recover in "My orders") · COD and bank-transfer = `pending`, not "paid" · guest vs signed-in · RTL + mobile sticky pay button not covering content.

## Done when
No raw card data anywhere · no client-computed charge · pending disables submit · every state has UI + keys in `ar` and `en` · `rules-review` passes.
