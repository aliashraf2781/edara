---
name: new-shared-field
description: Create or extend a unified shared control (select menu, filter, sort, price, quantity stepper, product card) in components/common so it is used identically across the whole site. Use when a select, dropdown, filter, sort, chip or card is needed in more than one place, or before writing any such control.
---

# New Shared Field / Control

Read `.claude/rules/reusable-components.md`, `components.md`, `responsive-and-direction.md`.

## Steps
1. **Search first**: `components/common`, feature components, `components/ui`. If the concept exists, **use or extend it** — stop here.
2. **Wrong reason to create one**: used once → keep it in the feature. Build the shared version when the 2nd use appears (then migrate the 1st use in the same change).
3. **Wrap shadcn**, don't fork it: e.g. `SelectField` over `ui/select`, never over a raw `<select>`.
4. **API = data, not JSX**:
   ```tsx
   interface SelectFieldProps {
     options: { value: string; labelKey: ParseKeys }[]
     value: string
     onChange: (value: string) => void
     placeholderKey?: ParseKeys
     className?: string
   }
   ```
   Translate in the component with `t()`. ≤ 6 props, `className` merged with `cn()`.
5. **Filters are config**: `{ id, type: 'select' | 'multi' | 'range' | 'toggle', labelKey, options }`. A single `FilterPanel` renders any config; state lives in `useUrlFilters(config)` (URL search params ↔ Zod-validated object). Adding a filter = adding a config entry.
6. **Responsive**: same component renders in a `Sheet` on mobile and a sidebar on desktop — no second implementation.
7. **Built-in states**: disabled, loading, error, empty options, RTL/LTR, keyboard, focus ring, `aria-label`.
8. **Migrate** existing duplicates to the shared component and delete them.
9. Add `ar` + `en` keys (`add-translation`); numbers/prices only via `Price`/`formatCurrency`.

## Done when
One component per concept site-wide · no business logic or fetching inside it · ≤ 150 lines · visual change possible by editing tokens or this one file.
