import type { QueryParams } from '~/lib/api/query'

export const AUDIT_PER_PAGE = 25
export const ACTOR_MAX_LENGTH = 100

export type AuditListParams = {
  page: number
  perPage: number
  tenant: string
  category: string
  event: string
  actor: string
  from: string
  to: string
}

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/

/** A hand-edited URL must not reach the server as a 422: bad dates are dropped. */
const validDay = (value: string): string => {
  if (!ISO_DAY.test(value)) return ''
  return Number.isNaN(new Date(`${value}T00:00:00Z`).getTime()) ? '' : value
}

/** `to` before `from` is a 422, and a swapped range is what the person meant. */
export const normalizeRange = (from: string, to: string): { from: string; to: string } => {
  const start = validDay(from)
  const end = validDay(to)
  return start && end && end < start ? { from: end, to: start } : { from: start, to: end }
}

export const toAuditQuery = (params: AuditListParams): QueryParams => {
  const range = normalizeRange(params.from, params.to)
  return {
    page: params.page,
    per_page: params.perPage,
    tenant: params.tenant.trim(),
    category: params.category,
    event: params.event,
    actor: params.actor.trim().slice(0, ACTOR_MAX_LENGTH),
    from: range.from,
    to: range.to,
  }
}
