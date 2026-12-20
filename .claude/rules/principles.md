# Core Principles

1. **No big files.** Hard limits:
   - Component file: **≤ 150 lines**
   - Hook / util / service file: **≤ 100 lines**
   - Function: **≤ 30 lines**, one job only
   - Over the limit? Split it before adding more.
2. **DRY.** The same logic or markup in 2 places → extract it. Check `src/components`, `src/hooks`, `src/lib` for an existing one **before** writing new code.
3. **Readable for juniors.** Prefer obvious code over clever code. No nested ternaries, no one-letter names, no magic numbers (use named constants).
4. **Maintainable.** One reason to change per file. Small public surface. Easy to delete.
5. **Single responsibility.** UI renders, hooks hold logic, services talk to the API, utils are pure.
6. **Comments explain *why*, never *what*.** If code needs a *what* comment, rename or split it instead.
7. **No dead code.** No commented-out code, unused imports, unused props, or `console.log`.
8. **Don't over-engineer.** Build what is asked. No speculative abstraction until the 2nd real use (rule of two).

## Simple, readable, maintainable — edge cases
9. **Simplest thing that works.** Before adding a file, hook, prop, or library ask: can existing code do it? If a change needs > 3 new files, say why in the plan first.
10. **One way to do each thing.** Pick the existing pattern (one select, one price, one filter mechanism, one fetch path). A second way needs a written reason.
11. **Names carry meaning.** Use the domain word consistently (`product`, `cart`, `order`) — see [no-ai-slop](no-ai-slop.md).
12. **Delete before you add.** Remove code made obsolete by your change in the same edit.
13. **Easy to delete.** A feature's folder can be removed without breaking others (only `index.ts` is imported from outside).
14. **Make impossible states impossible.** Model state as unions (`'idle' | 'loading' | 'error'`), not three booleans.
15. **Handle the unhappy path in the same change**: empty, error, slow, offline, huge, tiny, very long text, missing image.
16. **Reuse is mandatory for UI concepts** — see [reusable-components](reusable-components.md).
17. **No N+1 requests, no waterfalls.** Batch related data into one request and start independent requests together — see [data-fetching](data-fetching.md).
