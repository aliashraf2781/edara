import { useQuery } from '@tanstack/react-query'
import type { VerdictMode } from '~/lib/qualitative'
import { schoolApi } from './client'
import { schoolKeys } from './keys'

/** A year that has archived results (the platform moves the older years there when a new one becomes current). */
export type ArchiveYear = {
  academic_year_id: string
  code: string
  name: string
  results: number
}

/** One archived result, as the archive endpoint returns it (a frozen snapshot of the live row). */
export type ArchivedResult = {
  id: string
  academic_year_id: string
  exam_period_id: string
  score: number | null
  max_score: number | null
  qualitative_rating: string | null
  verdict_mode?: VerdictMode | null
  is_absent: boolean
  status: string
  student?: {
    student_code?: string
    first_name?: string
    father_name?: string | null
    family_name?: string | null
  } | null
  grade_subject?: { subject?: { name?: string } | null } | null
}

export function useArchiveYears(enabled = true) {
  return useQuery({
    queryKey: schoolKeys.archiveYears(),
    queryFn: ({ signal }) => schoolApi.get<ArchiveYear[]>('/school/results-archive/years', undefined, { signal }),
    enabled,
    staleTime: 60 * 1000,
  })
}

export function useArchivedResults(params: { academicYearId: string; page: number; perPage: number }) {
  const query = { academic_year_id: params.academicYearId, page: params.page }
  return useQuery({
    queryKey: schoolKeys.archiveList(query),
    queryFn: ({ signal }) =>
      schoolApi.getPage<ArchivedResult>('/school/results-archive', query, { signal }, params.perPage),
    enabled: params.academicYearId !== '',
    placeholderData: (previous) => previous,
  })
}
