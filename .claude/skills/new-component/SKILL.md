---
name: new-component
description: Create a React component following project rules (shadcn first, typed props, logical RTL Tailwind, translated text, loading/empty/error states). Use when the user asks to build a component, card, list, widget, or section.
---

# New Component

Read `.claude/rules/components.md`, `styling.md`, `localization.md`.

## Steps
1. **Reuse check**: search `src/components/common`, the feature's `components/`, and `src/components/ui`. Reuse or compose if something close exists.
2. **Place it**: used by one feature → `features/<f>/components/`; used by 2+ → `components/common/`.
3. **Create** `kebab-case.tsx` with a named PascalCase export:
   ```tsx
   interface InvoiceCardProps {
     invoice: Invoice
     className?: string
   }

   export function InvoiceCard({ invoice, className }: InvoiceCardProps) {
     const { t } = useTranslation('invoices')
     return <Card className={cn('p-4', className)}>…</Card>
   }
   ```
4. Logic over ~10 lines → move to `hooks/use-<name>.ts`. Repeated JSX → extract an item component.
5. Styling: semantic tokens only, logical classes (`ms-`, `pe-`, `text-start`), mobile-first, `cn()` for merging.
6. All text via `t()`; add keys to `ar` and `en` (use `add-translation`).
7. Data components handle loading (`Skeleton`), empty (`Empty`), error (`Alert`).
8. Accessibility: semantic elements, `aria-label` on icon buttons, labelled inputs.

## Done when
≤ 150 lines · ≤ 6 props · no `any` · no raw colors · no hard-coded text.

## E-commerce additions
- Step 1 is mandatory for select/filter/sort/price/card/quantity/badge: use the shared one (`new-shared-field`). Never create `ProductCard2` or a local `<select>`.
- Money only through `Price` / `formatCurrency` with a `Money` value (integer minor units).
- Verify at 375px RTL and LTR; longest Arabic/English mock strings must wrap or clamp, never overflow.
- Images: `alt` key, `width`/`height` or `aspect-ratio`, lazy below the fold.
- Copy follows [no-ai-slop](../../rules/no-ai-slop.md): no filler, no fake claims, no emoji icons.
