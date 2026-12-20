---
name: split-large-file
description: Refactor a file that exceeds size limits or mixes responsibilities into small focused files without changing behavior. Use when a file is over 150 lines (component) or 100 lines (hook/util), or the user asks to split, clean, or refactor.
---

# Split Large File

Read `.claude/rules/principles.md`.

## Steps
1. Read the whole file. List its responsibilities (UI, state/logic, data, formatting, constants, types).
2. Plan the split in 2–4 lines **before** editing: new file names + what each owns.
3. Extract in this order, safest first:
   - constants & types → `constants.ts` / `types.ts`
   - pure helpers → `lib/` (or feature `utils`)
   - logic (state, effects, handlers) → `use-<name>.ts`
   - repeated or large JSX → child components
   - data calls → `services/`
4. Check for duplicates already in the repo; reuse instead of creating a twin (DRY).
5. Keep behavior identical. Update imports, use `@/` alias, remove dead code.
6. Run `npm run lint` and `npm run build`.

## Done when
Every resulting file within limits, one responsibility each, no behavior change.
