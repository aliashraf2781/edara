import { useQuery } from '@tanstack/react-query'
import { useLocale } from '~/lib/i18n/locale-context'
import { adminApi } from './client'
import { toAuditQuery, type AuditListParams } from './audit-query'
import { adminKeys } from './keys'
import type { AuditEventGroup, AuditLogEntry } from './types'

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** PHP serialises an empty map as `[]`; the screen always wants an object. */
const asObject = <T,>(value: unknown): Record<string, T> => (isRecord(value) ? (value as Record<string, T>) : {})

const orNull = (value: unknown): string | null => (typeof value === 'string' && value !== '' ? value : null)

export function normalizeAuditEntry(raw: AuditLogEntry): AuditLogEntry {
  const causer: Partial<AuditLogEntry['causer']> = isRecord(raw.causer) ? raw.causer : {}
  return {
    ...raw,
    id: String(raw.id),
    event: orNull(raw.event),
    description: raw.description ?? '',
    causer: { name: orNull(causer.name), type: causer.type ?? null },
    school: isRecord(raw.school) ? raw.school : null,
    subjectName: orNull(raw.subjectName),
    changes: asObject(raw.changes),
    details: asObject(raw.details),
    ip: orNull(raw.ip),
    userAgent: orNull(raw.userAgent),
  }
}

export function useAuditLog(params: AuditListParams, enabled: boolean) {
  const { locale } = useLocale()
  const query = toAuditQuery(params)
  return useQuery({
    queryKey: adminKeys.auditLogs(query, locale),
    queryFn: async ({ signal }) => {
      const page = await adminApi.getPage<AuditLogEntry>('/admin/audit-logs', query, { signal }, params.perPage)
      return { ...page, data: page.data.map(normalizeAuditEntry) }
    },
    enabled,
    placeholderData: (previous) => previous,
  })
}

/** Changes only with a release, so it is fetched once per language. */
export function useAuditEvents(enabled: boolean) {
  const { locale } = useLocale()
  return useQuery({
    queryKey: adminKeys.auditEvents(locale),
    queryFn: async ({ signal }) => {
      const groups = await adminApi.get<AuditEventGroup[] | null>('/admin/audit-logs/events', undefined, { signal })
      return Array.isArray(groups) ? groups : []
    },
    enabled,
    staleTime: Infinity,
  })
}
