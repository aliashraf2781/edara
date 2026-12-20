# Component Rules

> **Applies to this app only as amended by [app-stack](app-stack.md)** (own `src/ui`, lucide, `useDict`, `portals/`, `~/` alias, not e-commerce).

## Always
- **Reuse shadcn first.** Use `src/components/ui/*` (Button, Card, Dialog, Table, Field, …) before building anything custom. Add missing ones with `npx shadcn@latest add <name>`.
- **Never edit `components/ui/*` for app needs.** Wrap or compose them in `components/common` or the feature.
- Function components + hooks only. One component per file, **named export**, file name `kebab-case.tsx`, component name `PascalCase`.
- Props: a typed `interface <Name>Props` above the component. Destructure in the signature. Keep ≤ 6 props; more → group or split.
- Extend native props when wrapping: `React.ComponentProps<"button">`. Always forward `className` and merge with `cn()`.
- Prefer **composition** (`children`, slots) over many boolean/flag props.

## Structure of a component file
1. imports  2. constants  3. props interface  4. component  5. (small private helpers at bottom)

## Logic vs UI
- More than ~10 lines of logic (state, effects, handlers) → move to a custom hook `use-xxx.ts`.
- Components stay declarative: render props → JSX.
- Repeated JSX (3+ similar blocks, or `.map` with big bodies) → extract an item component.
- Lists need stable `key` (id, never index when list can change).

## States — every data component handles
loading (`Skeleton`/`Spinner`) · empty (`Empty`) · error (`Alert`) · success.

## Accessibility
- Interactive = `button`/`a`, never a clickable `div`.
- Icon-only buttons need `aria-label`. Inputs need `Label`/`Field`. Images need `alt`.
- Keep keyboard focus visible; don't remove outlines.

## Don't
- No inline styles, no `any`, no prop drilling past 2 levels (use composition or context).
- No `useEffect` for derived data or event handling — compute it or use a handler.
- Don't add `useMemo`/`useCallback` by default (React Compiler is enabled).
