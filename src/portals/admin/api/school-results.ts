import { useQuery } from '@tanstack/react-query'
import type { QueryParams } from '~/lib/api/query'
import { adminApi } from './client'
import { adminKeys } from './keys'
import { studentQuery, type SchoolStudentParams } from './school-students'
import type { SchoolResultRow } from './school-data-types'

export type SchoolResultParams = SchoolStudentParams & {
  termId: string
  subjectId: string
}

const resultQuery = (params: SchoolResultParams): QueryParams => ({
  ...studentQuery(params),
  term_id: params.termId,
  subject_id: params.subjectId,
})

export function useSchoolResults(code: string, params: SchoolResultParams, enabled = true) {
  const query = resultQuery(params)
  return useQuery({
    queryKey: adminKeys.schoolResults(code, query),
    queryFn: async ({ signal }) =>
      adminApi.getPage<SchoolResultRow>(`/admin/tenants/${code}/results`, query, { signal }, params.perPage),
    enabled: enabled && code !== '',
    placeholderData: (previous) => previous,
  })
}
