import { useQuery } from '@tanstack/react-query'
import type { QueryParams } from '~/lib/api/query'
import { adminApi } from './client'
import { adminKeys } from './keys'
import type { SchoolStudentRow, StudentDetail } from './school-data-types'

export type SchoolStudentParams = {
  page: number
  perPage: number
  search: string
  gradeId: string
  classroomId?: string
  stage?: string
}

export const studentQuery = (params: SchoolStudentParams): QueryParams => ({
  page: params.page,
  per_page: params.perPage,
  search: params.search,
  grade_id: params.gradeId,
  classroom_id: params.classroomId,
  stage: params.stage,
})

export function useSchoolStudents(code: string, params: SchoolStudentParams, enabled = true) {
  const query = studentQuery(params)
  return useQuery({
    queryKey: adminKeys.schoolStudents(code, query),
    queryFn: async ({ signal }) =>
      adminApi.getPage<SchoolStudentRow>(`/admin/tenants/${code}/students`, query, { signal }, params.perPage),
    enabled: enabled && code !== '',
    placeholderData: (previous) => previous,
  })
}

export function useSchoolStudent(code: string, id: string, enabled = true) {
  return useQuery({
    queryKey: adminKeys.schoolStudent(code, id),
    queryFn: ({ signal }) =>
      adminApi.get<StudentDetail>(`/admin/tenants/${code}/students/${id}`, undefined, { signal }),
    enabled: enabled && code !== '' && id !== '',
  })
}
