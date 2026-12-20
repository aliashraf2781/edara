# Payment & Checkout (highest-risk area)

The client **never** decides money. The server owns prices, totals, stock, discounts, and payment status. The client displays and requests.

## Hard rules
1. **Never touch raw card data.** No card number/CVV/expiry in our inputs, state, logs, storage, or network calls. Use the provider's hosted page, redirect, or hosted fields/iframe (PCI scope stays with the provider). If a task seems to need a raw card field, stop and ask.
2. **Server recalculates everything.** Client sends `{ productId, variantId, quantity }` + coupon code; never `price`/`total`. Client totals are display-only previews.
3. **Money = integer minor units + ISO currency** (`{ amount: 1999, currency: 'EGP' }`). Never floats. Format only via `formatCurrency` ([localization](localization.md)). Currency/decimals come from `Intl`, not hard-coded.
4. **Payment success is decided by the server** (webhook/status endpoint), never by a redirect query string like `?status=success`. The result page **polls/fetches the order status** and shows what the server says.
5. **Idempotency.** Every create-order/pay request sends an `Idempotency-Key` (UUID created once per checkout attempt, reused on retry). Submit button is disabled + `Spinner` while pending. Double-click, back button, and refresh must never create two charges.
6. Never put order id + amount + personal data in URLs beyond an opaque order id/token; never log them.

## Checkout state machine (explicit, typed)
```
cart → address → shipping → payment → reviewing → processing → (paid | failed | requires_action | pending) 
```
Model as a union type + one hook (`use-checkout.ts`); components render by state. No scattered booleans (`isPaying && !isFailed…`).
- `requires_action` (3-D Secure / bank redirect): resume the same order after return.
- `pending` (cash on delivery, bank transfer, delayed methods): show clear "awaiting confirmation" state, not "success".
- Resumable: reload mid-checkout restores from server (cart/order id), not from client-only state.

## Edge cases to handle (each needs UI + translated message)
- Price or stock changed between cart and pay → server rejects; show a diff ("price updated") and require re-confirm. Never silently charge a different amount.
- Item went out of stock / quantity above available → block with the item named; offer to adjust.
- Payment declined / insufficient funds / expired card / provider timeout → generic translated message + retry + choose another method; keep the cart.
- User closes the tab after paying but before the result page → order status is recoverable from "My orders".
- Network drop on submit → treat as **unknown**, fetch order status by idempotency key before allowing retry (avoid double charge).
- Coupon invalid/expired/not stackable/minimum not met → inline error under the coupon field, totals unchanged.
- Currency/locale: show the charge currency next to the final total; tax/shipping lines itemised; `tabular-nums`, aligned.
- Guest vs signed-in checkout; address validation (country-specific phone/postcode via Zod, errors as keys).
- Cash on delivery: separate method, shows fee if any, confirms as `pending`.
- Refunds/cancellation: only server-driven statuses displayed; no client "refund" math.

## UI/UX
- Order summary visible during every step (collapsible on mobile). Final button text names the amount: "Pay 1,999.00 EGP".
- Trust cues are **real** (accepted methods icons, secure-payment note, return policy link) — no fake badges/counters.
- Confirmation page: order number, items, total, method, delivery estimate, next action. Clear cart only after server confirms `paid`/`pending`-accepted.
- Error copy: what happened + what to do, never provider codes or raw messages ([ux](ux.md)).

## Code structure
```
features/checkout/
  schemas/      # address, shipping, order-request, order-status (Zod)
  services/     # create-order, get-order-status, apply-coupon (api-client only)
  hooks/        # use-checkout (state machine), use-order-status, use-apply-coupon
  components/   # one file per step + order-summary + payment-method-picker
features/payments/   # provider adapters behind ONE interface (see below)
```
- Provider adapter interface (`PaymentProvider`): `start(order) → {redirectUrl | clientSecret}`. Components never import a provider SDK directly; swapping provider touches one folder.
- Provider SDKs are lazy-loaded **only on the payment step**, never in the initial bundle.
- Provider keys: only the **public/publishable** key in `VITE_*` via `lib/env.ts`. Secret keys never in the repo or client.
- Mutations for payments: **no optimistic updates**, no automatic retry on non-idempotent calls.

## Testing / mocks
Mock payment states (`paid`, `failed`, `requires_action`, `pending`, price-changed, out-of-stock, timeout) in the mock layer ([mock-data](mock-data.md)) so every branch is reachable without a real provider.
