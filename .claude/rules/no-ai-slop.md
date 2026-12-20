# No AI Slop

Code and UI must look like a careful human on this team wrote them for *this* product.

## Code slop — reject
- Comments that restate code (`// loop over items`), banner/section comments, JSDoc on obvious functions, emoji in code or logs.
- Over-defensive code: try/catch that swallows, `?.` / `?? ''` on values the types say always exist, null checks for impossible states, fallback chains nobody can reach.
- Needless abstraction: wrappers around one call, `utils/helpers.ts` dumping grounds, factories/HOCs/context for a single use, generic `<T>` nobody needs, config for things that never change.
- Dead & speculative code: unused props/exports/params, "future-proof" options, feature flags without a feature, TODOs without a reason.
- Fake or placeholder logic presented as real: hard-coded success returns, `setTimeout` pretending to be an API **outside the mock layer**.
- Inconsistent names for the same thing (`product/item/goods`) — pick one domain word and keep it.
- Huge "do everything" components generated in one pass. Small and boring beats clever.
- Re-implementing what shadcn, Tailwind, `Intl`, date-fns, or an existing helper already does.

## Copy slop — reject
- Filler marketing copy: "Elevate your experience", "Seamlessly", "Unlock", "cutting-edge", "game-changer", "Welcome to the future of…".
- Lorem ipsum, "Lorem"-like Arabic filler, "Product 1 / Item 2", "Click here", "Submit".
- Invented claims: fake reviews, fake counters ("1,200 sold today"), fake urgency timers, fake "secure" badges, fake brand/partner logos, fake awards.
- Robotic Arabic (literal machine translation). Arabic copy is written natively, short, direct; get a human review flag in the PR notes for new marketing copy.
- Copy rules: say what it is and what happens next. Buttons are verbs ("Add to cart", "Pay now"). Errors: what happened + what to do.

## Visual slop — reject
- Generic gradient hero + three identical feature cards + glassmorphism on everything.
- Emoji as icons, mixed icon sets (Hugeicons only), icon in every heading for decoration.
- Random shadows/rounding/spacing per component; anything not from tokens and the Tailwind scale.
- Purple→blue gradients, glow effects, stock-looking blobs, decorative animation with no purpose.
- Centered-everything layouts, walls of cards, no hierarchy. Real e-commerce hierarchy: image → name → price → action.
- Placeholder boxes shipped as "design". Use real mock images ([mock-data](mock-data.md)).

## Self-check before finishing
1. Could a junior explain every line? Delete the lines they couldn't.
2. For each new file/abstraction: what breaks if I delete it? Nothing → delete it.
3. Read all new user-facing text out loud in Arabic and English: would a real shopper say/read this?
4. Is every number, badge, and claim in the UI real or clearly mock data?
