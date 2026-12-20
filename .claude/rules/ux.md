# UX Rules

## Feedback — the user always knows what is happening
- Every async action shows state: button `Spinner` + disabled while pending, `Skeleton` for loading content (match final layout, avoid layout jumps).
- Success/failure → `toast` (short, translated). Blocking errors → inline `Alert` with a way to retry.
- Empty states use `Empty` with a clear message and the next action ("Add first invoice").

## Forms
- Label every field (`Field` + `Label`); placeholder is a hint, never a label.
- Validate on blur/submit, show the error **under the field**, in plain translated language. Keep user input on error.
- Mark required fields, set correct `type`, `inputMode`, `autoComplete`, so mobile keyboards and autofill work.
- Focus the first invalid field on failed submit. Enter submits.
- Warn before losing unsaved changes.

## Safety for money actions
- Destructive/irreversible actions (delete, pay, transfer) need `AlertDialog` confirmation that names the thing and the amount. Prefer **undo** over confirm when possible.
- Show amounts with currency, consistent decimals, and align numbers (`tabular-nums`).
- Use clear status badges (paid / pending / overdue) — never color alone; add text or icon.

## Layout & navigation
- Mobile-first; thumb-friendly targets (≥ 40px), primary action easy to reach.
- Consistent patterns: same action in same place, same wording everywhere (reuse `common` keys).
- Tables: sortable/searchable/paginated when long; on mobile collapse to cards or allow horizontal scroll.
- Show where the user is: active nav item, breadcrumbs for deep pages, meaningful page titles.
- Don't block the page for what can load in the background.

## Accessibility (WCAG AA)
- Contrast ≥ 4.5:1 (use tokens), visible focus ring, full keyboard navigation, logical tab order.
- Use semantic HTML and ARIA only when native elements can't do it. Dialogs trap and restore focus (shadcn does).
- Respect `prefers-reduced-motion`; keep animations short and purposeful.
- Don't convey info by color only.

## Errors
- Plain language: what happened + what to do next. Never show stack traces, codes or raw server messages.
- Add a top-level `ErrorBoundary` and a 404 page so the app never white-screens.

## E-commerce UX — edge cases to cover
- **Product states**: in stock · low stock ("3 left", only if real) · out of stock (disabled add-to-cart + "notify me" if supported) · backorder · discontinued · unavailable variant (disabled, not hidden) · on sale (old price struck + sale price + text, not color alone).
- **Variant picker**: first available variant preselected; choosing one changes price, image, stock and SKU together; invalid combos are disabled with a reason.
- **Add to cart**: instant feedback (button spinner → toast or mini-cart), badge updates, no page jump; errors name the item (out of stock, max qty).
- **Cart**: empty state with next action · quantity min/max/stock limits · remove with **undo** · price/stock-changed banner · itemised totals (subtotal, discount, shipping, tax, total) · persists across reload and login.
- **Search & listing**: results count · no-results state with suggestions/clear filters · active filter chips + "clear all" · sort · filters and scroll preserved on back navigation · refetch keeps old results dimmed (no layout jump).
- **Forms**: address/phone validation per country, inline errors as keys, autofill-friendly, guest checkout, single column on mobile ([payment](payment.md)).
- **Trust**: shipping cost/time and return policy visible *before* checkout; the total never changes surprisingly at the last step.
- **Offline / slow**: offline banner exists; cart actions fail clearly; never lose form input.
- **Accessibility**: carousels have pause + keyboard + `aria-label`; filters are a labelled group; price changes announced (`aria-live="polite"`); skip link to main content; image zoom has a keyboard alternative.
- Every list/grid: skeleton · empty · error with retry · success. Every action: pending · success · failure.
- Same control = same component = same wording ([reusable-components](reusable-components.md)).
