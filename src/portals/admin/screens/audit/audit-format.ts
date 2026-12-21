import type { Definition } from '~/ui/definition-list'
import type { StampTone } from '~/ui/stamp'
import type { auditText } from './audit.i18n'

type AuditCopy = (typeof auditText)['en']

export const AUDIT_TIME_ZONE = 'Africa/Cairo'
const MAX_VALUE_LENGTH = 200

/** The events an administrator most needs to notice. */
const HIGHLIGHTED_EVENTS: Record<string, StampTone> = {
  'auth.login_failed': 'danger',
  'import.deleted': 'danger',
  'school.deleted': 'danger',
  'year.current_changed': 'attention',
}

export const highlightTone = (event: string | null): StampTone | null =>
  (event && HIGHLIGHTED_EVENTS[event]) || null

const clip = (value: string) => (value.length > MAX_VALUE_LENGTH ? `${value.slice(0, MAX_VALUE_LENGTH)}…` : value)

export function formatAuditValue(value: unknown, text: AuditCopy): string {
  if (value === null || value === undefined || value === '') return '—'
  if (typeof value === 'boolean') return value ? text.detail.yes : text.detail.no
  if (typeof value === 'string') return clip(text.detailValues[value] ?? value)
  if (typeof value === 'number') return String(value)
  if (Array.isArray(value)) return clip(value.map((item) => formatAuditValue(item, text)).join(', '))
  return clip(JSON.stringify(value))
}

const isScalarOrList = (value: unknown) => typeof value !== 'object' || value === null || Array.isArray(value)

/** Unknown keys can appear; those that are plain values show under their raw name. */
export function detailDefinitions(details: Record<string, unknown>, text: AuditCopy): Definition[] {
  return Object.entries(details)
    .filter(([, value]) => isScalarOrList(value))
    .map(([key, value]) => ({ term: text.detailKeys[key] ?? key, value: formatAuditValue(value, text) }))
}

export const fieldLabel = (field: string, text: AuditCopy) => text.fields[field] ?? field
