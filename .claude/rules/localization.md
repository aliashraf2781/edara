# Localization (i18n)

> **Applies to this app only as amended by [app-stack](app-stack.md)** (own `src/ui`, lucide, `useDict`, `portals/`, `~/` alias, not e-commerce).

Languages: **Arabic (`ar`, default, RTL)** and **English (`en`, LTR)**. Adding a language must never require touching components.

## Library
`i18next` + `react-i18next` (not installed yet — add with the first localized screen). Use `Intl` for numbers, currency and dates.

## Structure
```
src/
  locales/
    ar/  common.json  invoices.json  …   # one JSON per feature/namespace
    en/  common.json  invoices.json  …
  lib/i18n/
    config.ts          # i18next init, default 'ar', fallback 'en'
    use-direction.ts   # lang → 'rtl' | 'ltr'
```
- One namespace per feature (`invoices`, `accounts`) + `common` for shared words (save, cancel, …).
- `ar` and `en` files must always have **identical keys**.

## Rules
1. **No hard-coded user-facing text** in components — not in JSX, `placeholder`, `aria-label`, `alt`, `title`, toasts, or Zod messages. Always `t('namespace:key')`.
2. Keys are semantic and nested: `invoices.status.paid`, `common.actions.save`. Never use the English sentence as the key.
3. Reuse `common` keys before adding new ones (DRY).
4. Dynamic text uses interpolation `t('welcome', { name })` — **never string concatenation**. Plurals use i18next plural keys (`_one`, `_other`; Arabic also `_zero _two _few _many`).
5. Zod/validation messages return **keys**, translated at render time.
6. Constants/enums hold keys, not labels: `{ value: 'paid', labelKey: 'invoices.status.paid' }`.
7. Don't translate inside services, utils or hooks — they return data/keys; components translate.

## No locale in the URL
- URLs never contain the language: `/invoices`, not `/ar/invoices` or `?lang=en`. No locale route prefix, no locale param.
- Route paths are fixed, language-neutral English slugs (`/invoices`, `/accounts`) — never translated. Titles/labels are translated, paths are not.
- The active language lives in **client state only**: persisted in localStorage, restored on load, default `ar`. Switching language re-renders in place; it never navigates or changes the URL.

## Direction & language switch
- On language change set `<html lang dir>` in one place (`use-direction.ts`), and drive `DirectionProvider` from the same value.
- Use only logical Tailwind classes (see [styling](styling.md)) so layout flips automatically.
- Flip directional icons with `rtl:rotate-180`. Do not flip logos, charts' time axes, phone numbers, or code.
- Persist the chosen language (localStorage) and restore on load.

## Numbers, money, dates
- All formatting goes through the shared helpers in `lib/` (`formatCurrency`, `formatNumber`, `formatDate`) built on `Intl` with the **active locale** — never inline `toFixed`, `toLocaleString` or manual date strings.
- Currency symbol/position comes from `Intl`, not from translation files.
- Digits: choose Arabic-Indic vs Latin once in the helpers (one config), not per screen.
- Mixed-direction text (Latin names/numbers inside Arabic): wrap in `<bdi>` or `dir="auto"`.

## Fonts
Cairo for `ar`, Roboto for `en` — switched by `lang` via the font tokens in `index.css`, not per component.

## Before finishing a UI change
- Search the diff for raw strings; every visible string has an `ar` **and** `en` key.
- Check the screen in both directions; no text clipping when Arabic is longer/shorter than English (avoid fixed widths on labels).

## E-commerce additions
- **Catalog content** (names, descriptions, categories, attributes) is localized **data from the API/mocks**, not locale files. Locale files hold UI text only. Follow the API contract for the shape; components pick the active-language field through one helper (`localize(field)`), falling back to the other language if missing.
- Slugs are language-neutral and stable; the visible title is localized.
- Unit labels, size labels, delivery text, order statuses, error codes → keys (`orders.status.shipped`), never raw server strings.
- Currency: one store currency from `env` via `formatCurrency`; data is always minor units.
- Dates/delivery estimates via `formatDate` + relative helpers; never `new Date().toLocaleString()`.
- Sorting Arabic text uses `Intl.Collator(locale)`. Search normalizes Arabic (alef/hamza variants, tashkeel, ى/ي, ة/ه) in **one** helper shared by client filters and mocks.
- Item/cart counts use plural keys (Arabic needs all six forms).
- SEO tags (title, description, OG, schema `name`/`description`) use the same `t()`/`localize()`; language-vs-SEO limits are in [seo](seo.md).
- Emails/SMS/legal pages are server-owned; the client only links to them.
- RTL/LTR layout details: [responsive-and-direction](responsive-and-direction.md).
