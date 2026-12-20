# Styling Rules

> **Applies to this app only as amended by [app-stack](app-stack.md)** (own `src/ui`, lucide, `useDict`, `portals/`, `~/` alias, not e-commerce).

## Tailwind v4 + shadcn tokens
- Style **only with Tailwind utility classes**. No new `.css` files, no inline `style`, no CSS-in-JS.
- Use **semantic tokens**, never raw colors: `bg-background text-foreground bg-card bg-muted text-muted-foreground bg-primary text-primary-foreground border-border`. No `#hex`, no `bg-blue-500`.
- Change a color/radius/font globally in `src/index.css` (`:root` / `.dark` variables), never per component.
- Merge conditional classes with `cn()` from `~/ui/cn`. Variants → `cva` (class-variance-authority), not string ifs.
- Spacing/size from the Tailwind scale (`p-4`, `gap-2`). Avoid arbitrary values (`w-[317px]`); if truly needed, add a named token.

## RTL-first (Arabic) — `rtl: true`
Use **logical** utilities so layout works in both directions:
- `ms-* me-* ps-* pe-*` not `ml-* mr-* pl-* pr-*`
- `start-* end-*` not `left-* right-*`
- `text-start text-end` not `text-left text-right`
- `border-s border-e`, `rounded-s rounded-e`
- Flip directional icons (arrows/chevrons) with `rtl:rotate-180`.
- Wrap overlays in the shadcn `DirectionProvider` (`components/ui/direction.tsx`).
- Fonts: Cairo for Arabic, Roboto for Latin (already imported in `index.css`).

## Responsive & theme
- **Mobile-first**: base = mobile, then `sm: md: lg:`.
- Support dark mode via tokens only (`dark:` only when a token can't cover it).
- Minimum touch target 40px; text never below 14px on mobile.

## Class hygiene
- Order: layout → box → typography → color → effects → state. (Prettier Tailwind plugin if added.)
- Class string over ~8 utilities or reused twice → extract a component or `cva` variant, not a copied string.
- Icons: **lucide-react** only, via `~/ui/icon.tsx`.

## Numbers & money
Format via one shared helper in `lib/` — see [localization](localization.md). Never format inline.

## Related
- Mobile-first patterns, RTL/LTR flipping rules, and verification steps: [responsive-and-direction](responsive-and-direction.md).
- One visual shape per concept (select, filter, card, price): [reusable-components](reusable-components.md). Don't restyle per page — change the token or the shared component.
- Visual anti-patterns (gradient heroes, emoji icons, random shadows): [no-ai-slop](no-ai-slop.md).
- Safe areas, `dvh`, `aspect-ratio` that the scale doesn't cover → add a named utility/token in `index.css` once, not arbitrary values in components.
