# Security (financial app — treat all data as sensitive)

> **Applies to this app only as amended by [app-stack](app-stack.md)** (own `src/ui`, lucide, `useDict`, `portals/`, `~/` alias, not e-commerce).

## Secrets & config
- No secrets, API keys or tokens in code or git. Only `VITE_*` env vars for **public** values (they ship to the browser). Real secrets live on the server.
- Access env through one typed `lib/env.ts`, validated with Zod at startup.

## Auth & sessions
- Prefer **httpOnly, Secure, SameSite cookies** set by the server. Never store tokens in `localStorage`/`sessionStorage`.
- UI route guards are for UX only — the **server must enforce** every permission. Never trust client-side role checks.
- Handle 401/403 in one place (the API client): redirect to login or show a forbidden state.

## Input & output
- Validate **all** user input with Zod (forms, URL params, API responses at the boundary). Never trust the shape of data from outside.
- Never use `dangerouslySetInnerHTML`, `eval`, `new Function`, or `innerHTML`. If HTML is unavoidable, sanitize with DOMPurify first.
- Validate URLs before use in `href`/redirects (allow only `https:`/relative paths) to block `javascript:` and open redirects.
- External links: `rel="noopener noreferrer"`.

## Data protection
- Don't put sensitive data (IDs, account numbers, amounts, personal info) in URLs, logs, error messages, analytics or `console`.
- Mask sensitive values by default in the UI (e.g. `•••• 1234`); show full value only on explicit action.
- Don't cache sensitive responses longer than needed; clear query cache and state on logout.
- Never log or persist full card/IBAN numbers on the client.

## API & network
- One API client (`lib/api-client.ts`): base URL, auth, error mapping, timeouts. No ad-hoc `fetch` in components.
- Mutations (create/update/delete) must be idempotent-safe: disable submit while pending to avoid double payments.
- Error messages shown to users are generic and translated; details go to the server logs, not the UI.

## Dependencies
- Add a package only if necessary; prefer already-installed ones. Run `npm audit` before releases. Pin via lockfile.

## E-commerce additions
- **Payments**: follow [payment](payment.md) — no raw card data, server-owned prices/totals, idempotency keys, server-confirmed status.
- Never trust client prices, discounts, stock, or order status; the UI only displays what the server returned.
- **JSON-LD / metas** built from product text: serialize with `JSON.stringify` and escape `<` (`<`); never inject raw HTML from the CMS/API. Rich-text descriptions are sanitized (DOMPurify) or rendered as plain text.
- Third-party scripts (analytics, chat, pixels, payment SDK): load lazily, after consent where required, from pinned origins; keep them off checkout pages unless the payment provider requires one. Prefer a strict CSP set at the host; no inline scripts except JSON-LD.
- User-generated content (reviews, Q&A, names, addresses) renders as text, never HTML; links in it get `rel="nofollow ugc noopener noreferrer"`.
- Cart, checkout, account, order pages: `noindex`, no-store caching, query cache cleared on logout.
- Debounce search, stop repeated coupon attempts after a server 429, use generic messages (don't reveal whether an email/coupon exists).
- Prevent open redirects on `?next=` / post-login / post-payment return URLs: allow only same-origin relative paths.
- Uploads (avatar, review photos): validate type/size client-side for UX; the server re-validates.
- Mock/test data never contains real personal data or real card numbers ([mock-data](mock-data.md)).
