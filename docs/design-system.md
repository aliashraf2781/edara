# Edara — DAYOS V2.0 Brutalist Editorial Design System

Updated on branch `feat/dayos-design-system`.

## Identity

Monochromatic brutalist editorial SaaS interface adapted to Edara's fixed stack (**Vite 8, React 19, React Router 7, Tailwind CSS v4, own `src/ui/*`, `lucide-react` via `~/ui/icon.tsx`, `useDict` per-screen `*.i18n.ts`**).

- **Light canvas**: `#E5E5E5` (`bg-paper`) with flat `#FFFFFF` (`bg-surface`) floating cards, Carbon `#000000` (`bg-inverted` / `bg-primary`) anchors, and Mint `#D1FFCA` (`bg-accent`) reserved strictly as a filled accent surface with black text (`text-accent-foreground`).
- **Dark canvas**: `#111111` (`bg-paper`) with `#1C1C1C` (`bg-surface`) cards, `#242424` inverted surfaces, and Mint `#B7F5AE` (`bg-accent` / `bg-nav-active`) as active nav and featured highlight.
- **No resting drop shadows**: hierarchy comes from surface contrast, rounded geometry (`24px` cards, `32px` featured/inverted cards, `8px` controls, `12px` dropdowns), and hairline dividers.

## Typography

Self-hosted via `@fontsource/*`:
- **Arabic (`lang="ar"`, default RTL)**: `IBM Plex Sans Arabic` (400/500/600/700), line-height `1.6`, natural connected letterforms (never condensed, never uppercase, never wide letter-spacing).
- **English (`lang="en"`, LTR)**: `IBM Plex Sans` (400/500/600/700) for UI/body, `IBM Plex Sans Condensed` (600/700) uppercase for `.heading-display`, `IBM Plex Mono` (400/500) for technical micro-labels and `tabular-nums` numerals.

## WCAG 2.2 AA Contrast Safeguards

- Never use `text-accent` or thin `border-accent` on light surfaces — use `bg-accent text-accent-foreground` or `bg-primary text-primary-foreground`.
- Light `muted` tuned to `#5C5C5C` (5.3:1 on `#E5E5E5`, 6.7:1 on `#FFFFFF`).
- Dark `muted` tuned to `#999999` (5.9:1 on `#1C1C1C`).
- Light `attention` (warning) tuned to `#8F5B00` (5.5:1 on `#FFFFFF`).
- Semantic status colors: `success`, `attention`, `danger`, `info` (never replaced by brand mint).

## Shared Primitives (`src/ui/*`)

- Shell & Nav: `AppShell`, `Topbar`, `SidebarBrand`, `SidebarNavGroup`, `SidebarNavLink`, `SidebarNavFooter`, `Breadcrumbs`, `CommandPalette` (`Ctrl+K`), `AuthLayout`.
- Actions & Display: `Button` (`primary | secondary | accent | ghost` × `sm | md | lg`, `iconOnly`, `fullWidth`), `Card` (`standard | interactive | inverted | featured | compact`), `KpiCard` / `KpiGrid`, `Stamp` (`neutral | info | attention | success | danger | mint | outline | sealed`), `Avatar`, `Tabs` (`underline | pill`), `DropdownMenu`.
- Data & Forms: `DataTable` (sortable via `sortValue`), `Pagination`, `SearchInput`, `Select`, `TextInput`, `Textarea`, `Checkbox`, `Field`, `FilterChip`, `FileDropzone`.
- Charts: `BarChart` (horizontal & vertical, interactive focus/hover caption), `DonutChart` (interactive center readout & legend).
- Overlays & Feedback: `Dialog`, `ConfirmDialog`, `Modal`, `Drawer`, `ToastProvider`, `EmptyState`, `ErrorState`, `NoAccess`, `InfoNote`, `FormAlert`, `Spinner`, `ProgressBar`.

## Print Exemption

Official printed documents (`src/templates/**`, `print/**`, `enrollment-statement/**`, `extract/**`, `student-print-screen.tsx`) are strictly untouched and keep their own paper layout and Sultan print font.
