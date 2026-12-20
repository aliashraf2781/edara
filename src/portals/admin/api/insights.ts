import { useQuery } from '@tanstack/react-query'
import { adminApi } from './client'
import { adminKeys } from './keys'
import { normalizeSchoolStats } from './normalize-stats'
import type { AdminReference } from './school-data-types'

/**
 * The read-only windows the management portal has into a school's data. Every
 * endpoint here answers without a school login, so the operator never has to
 * switch portals to read a figure.
 */

/**
 * Grades, terms, classrooms and subjects — but one school's own, never a
 * cross-school "canonical" set, since each school defines its structure
 * freely (there is no shared curriculum to fall back to). `code` is
 * required; pass '' only where there genuinely is no single school in
 * view (the cross-school overview screen), which disables the query
 * rather than hitting an endpoint that can't answer for many schools at
 * once — that screen needs its own term-by-name design, not this.
 */
export function useAdminReference(code: string) {
  return useQuery({
    queryKey: adminKeys.reference(code),
    queryFn: ({ signal }) =>
      adminApi.get<AdminReference>(`/admin/tenants/${code}/reference`, undefined, { signal }),
    enabled: code !== '',
    staleTime: 30 * 60 * 1000,
  })
}

export function useSchoolInsights(termId: string) {
  return useQuery({
    queryKey: adminKeys.schoolInsights(termId),
    queryFn: async ({ signal }) => {
      const rows = await adminApi.get<unknown[]>('/admin/insights/schools', { term_id: termId }, { signal })
      return (Array.isArray(rows) ? rows : []).map(normalizeSchoolStats)
    },
    enabled: termId !== '',
    placeholderData: (previous) => previous,
    // Live counts: an import finishing elsewhere must show up on the next visit.
    staleTime: 0,
    refetchOnWindowFocus: true,
  })
}

export function useSchoolStats(code: string, termId: string, enabled = true) {
  return useQuery({
    queryKey: adminKeys.schoolStats(code, termId),
    queryFn: async ({ signal }) =>
      normalizeSchoolStats(
        await adminApi.get<unknown>(`/admin/tenants/${code}/stats`, { term_id: termId }, { signal }),
      ),
    enabled: enabled && code !== '' && termId !== '',
    placeholderData: (previous) => previous,
    staleTime: 0,
    refetchOnWindowFocus: true,
  })
}
