# Responsive (Mobile-First) & RTL/LTR

Most shoppers are on phones, in Arabic. Design for **375px RTL first**, then scale up and verify LTR.

## Breakpoints (Tailwind defaults, mobile-first)
Base = phone. Add `sm: md: lg: xl:` only to enhance. Never use `max-*:` to patch desktop layouts down. Test widths: **360, 390, 768, 1024, 1440**.

## Mobile-first e-commerce patterns
| Area | Mobile | Desktop |
|---|---|---|
| Product grid | 2 columns (`grid-cols-2`), tight gap | 3–5 columns |
| Filters | `Sheet`/`Drawer` opened by a "Filter" button with active-count badge; apply/clear in sticky footer | Sidebar panel (same `FilterPanel` component) |
| Sort | `SelectField` in toolbar | same |
| Product page | Image carousel → title → price → variants → sticky add-to-cart bar | Gallery + buy box side by side |
| Nav | Bottom/top compact bar + menu `Sheet`; search always reachable | Full header |
| Checkout | Single column, collapsible order summary, sticky pay button | Two columns |
| Tables (orders) | Card per row | `Table` |
- Primary action within thumb reach: sticky bottom bar must respect safe area (`pb-[env(safe-area-inset-bottom)]` via a named utility/token) and never cover content (add matching bottom padding).
- Touch targets ≥ 40px (prefer 44px) with ≥ 8px spacing. Text ≥ 14px (inputs ≥ 16px to stop iOS zoom).
- Use `dvh`/`svh`, not `vh`, for full-height layouts (mobile browser bars).
- No hover-only features: everything hover reveals must work with tap/focus. Use `hover:` only as enhancement (`@media (hover:hover)` is handled by Tailwind v4 defaults).
- No horizontal page scroll at any width. Horizontal scroll allowed only in deliberate carousels/chips rows (with scroll-snap, visible affordance).
- Prefer fluid layout (`grid`, `flex`, `min-w-0`, `truncate`/`line-clamp-*`) over fixed widths. Long names must wrap or clamp — never overflow.
- Images: `aspect-ratio` reserved (no layout shift), `sizes`/`srcset` per breakpoint, art-directed crops only if needed.
- Inputs: right `type`/`inputMode`/`autoComplete` (`tel`, `email`, `numeric`, `postal-code`); keyboard must not hide the focused field or the submit button.
- Performance on mid-range Android over 3G/4G is the baseline: see [performance](performance.md).

## RTL / LTR correctness
- Direction comes from one source (`use-direction.ts`) → `<html dir lang>` + `DirectionProvider`. Components never read the language to decide layout.
- **Logical utilities only** (`ms/me/ps/pe/start/end/text-start/border-s/rounded-s`) — see [styling](styling.md). Raw `left/right` allowed only for truly physical things (e.g. a video scrubber), with a comment why.
- **Flip** (`rtl:rotate-180` / `rtl:-scale-x-100`): chevrons, back/next arrows, "continue" arrows, progress direction, carousel prev/next, swipe direction, slide-in drawers (`Sheet side="start"`), toasts position.
- **Don't flip**: logos, product photos, play/pause media icons, checkmarks, clocks, charts' time axis, phone numbers, code, currency symbols placement (Intl decides).
- **Numbers & mixed text**: wrap Latin names/SKUs/emails/phones in `<bdi>` or `dir="auto"`; phone/SKU/URL inputs use `dir="ltr"` with `text-start`. Prices use `Price` (Intl) — no manual `{amount} EGP` concatenation.
- Digits: Arabic-Indic vs Latin chosen once in the format helpers.
- Carousels (Embla): pass `direction` from context; arrow keys and drag follow reading direction.
- Sliders (price range): RTL-aware (`Slider` with direction), min on the start side.
- Icons with built-in direction (cart badge position, search icon in input): use `start/end`, never left/right.
- Animations: slide-in from `start`/`end`, not left/right; respect `prefers-reduced-motion`.
- Scrollbars, text selection, `::placeholder`, and form validation icons must sit on the logical side.

## Verify (each UI change)
1. 375px **RTL**: no clipped/overflowing text, tap targets OK, nothing hidden behind sticky bars.
2. 375px **LTR** (switch language): layout mirrors correctly, mixed text readable.
3. 1280px both directions.
4. Longest Arabic and longest English strings from the mock data ([mock-data](mock-data.md)) fit.
5. Keyboard-only path works; focus order follows visual order in both directions.
