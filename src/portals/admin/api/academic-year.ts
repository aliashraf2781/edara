import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { adminApi } from './client'
import { adminKeys } from './keys'

/** The one academic year every school treats as "current", set by the platform admin. */
export type CurrentYear = {
  /** "2025/2026". */
  current: string
  /** Schools on the platform. */
  schools: number
  /** Schools whose own current year already matches `current`. */
  schoolsInSync: number
  /** Only in the answer to changing the year: results moved into the schools' archives. */
  archivedResults?: number
  /** Results of the new current year that came back from the archive. */
  restoredResults?: number
  /** Schools whose archive step failed (their year still changed). */
  archiveFailed?: string[]
}

/** Every academic year of the platform; only the platform admin adds one, and every school gets it. */
export type PlatformYears = {
  current: string
  schools: number
  years: { code: string; isCurrent: boolean; /** Schools that have this year. */ schools: number }[]
}

export function usePlatformYears(enabled: boolean) {
  return useQuery({
    queryKey: adminKeys.platformYears(),
    queryFn: ({ signal }) => adminApi.get<PlatformYears>('/admin/academic-years', undefined, { signal }),
    enabled,
  })
}

/** Adds a year to every school at once (global-admin / super-admin only). */
export function useAddYear() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (code: string) => adminApi.post<PlatformYears>('/admin/academic-years', { code }),
    onSuccess: (data) => client.setQueryData(adminKeys.platformYears(), data),
  })
}

/** Two four-digit years, the second one year after the first. */
export const isValidYearCode = (code: string): boolean => {
  const match = /^(\d{4})\/(\d{4})$/.exec(code)
  return match !== null && Number(match[2]) === Number(match[1]) + 1
}

export function useCurrentYear(enabled: boolean) {
  return useQuery({
    queryKey: adminKeys.currentYear(),
    queryFn: ({ signal }) => adminApi.get<CurrentYear>('/admin/academic-year/current', undefined, { signal }),
    enabled,
  })
}

/** Sets the current year for every school at once (global-admin / super-admin only). */
export function useSetCurrentYear() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (code: string) => adminApi.post<CurrentYear>('/admin/academic-year/current', { code }),
    onSuccess: (data) => client.setQueryData(adminKeys.currentYear(), data),
  })
}
