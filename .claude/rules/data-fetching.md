# Data Fetching — No N+1, No Waterfalls

Every extra request costs latency on a 3G/4G phone. Fetch **in bulk** and **in parallel**.

## No N+1
N+1 = one request for a list, then one more request **per item** (`products.map(p => getReviews(p.id))`).
- **Never** call a service/query inside a `.map`, `for`, `forEach`, or a per-row component (`<ProductCard>` calling `useReviews(id)`).
- Ask for the related data in the **same request**: the list endpoint returns what the card needs (price, image, rating summary, stock), or accepts `?include=` / `?ids=a,b,c`.
- Need many records by id → **one batch endpoint** (`getProductsByIds(ids)`), never `Promise.all(ids.map(getProduct))`.
- A list item shows only list-level data. Details load on the detail page, once.
- Mock handlers must mirror this: one handler call per screen need, with the same `include`/`ids` params as the real API ([mock-data](mock-data.md)).
- If the API lacks a batch/include option, **stop and ask for it** — do not hide an N+1 in the client.

## No waterfalls
Waterfall = request B starts only after request A finishes, though B does not need A's result.
- Independent queries start **at the same time**: sibling `useQuery` calls in one component/hook, or `useQueries` / `Promise.all` in a service.
- Only chain when B truly needs A's output (e.g. slug → product → its id). Say why in a short comment.
- **Never fetch in a child that renders after the parent's data arrives** if the parent already knows the params (route params, URL filters). Lift the query up, or prefetch it.
- No `useEffect` → `setState` → another `useEffect` fetch chains. TanStack Query only ([architecture](architecture.md)).
- No sequential `await` for independent calls (`await a(); await b();`) → `await Promise.all([a(), b()])`.
- Route-level data: start the fetch on navigation intent (`prefetchQuery` on link hover/touchstart, or the route loader), not after the lazy page chunk has mounted.
- Lazy chunks and data load **in parallel**: do not make data wait for the JS chunk or the chunk wait for data.
- Don't gate the whole page on one slow query: show the page, let each section show its own `Skeleton` (Suspense/`isPending` per section).
- Dependent data that is unavoidable (cart → shipping quote) → one server endpoint that returns both, instead of two round trips.

## Shared rules
- One query key per resource; the same data requested twice is **deduped** by TanStack Query — reuse the hook instead of a second fetch ([performance](performance.md)).
- Pass `signal` so stale requests cancel ([security](security.md) API client).
- Don't `refetch` in loops or on a timer without a reason; use `staleTime` and invalidation.

## Review checklist (each data change)
1. Open the Network tab: number of requests for one screen. Does it grow with the number of items? → N+1, fix.
2. Do requests start at the same time, or stair-step? → waterfall, fix.
3. Is there a `.map`/loop containing a hook, service call, or `await`? → fix.
