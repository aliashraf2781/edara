import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { schoolApi } from './client'
import { schoolKeys } from './keys'
import type { Enrollment } from './types'

export type EnrollmentDraft = {
  academic_year_id: string
  grade_id: string
  classroom_id: string
  enrolled_on?: string
}

/**
 * A student's grade and classroom are enrollment history, not fields on the
 * student — which is why they never appear on the student form.
 */
export function useEnrollments(studentId: string) {
  return useQuery({
    queryKey: schoolKeys.enrollments(studentId),
    queryFn: ({ signal }) =>
      schoolApi.get<Enrollment[]>(`/school/students/${studentId}/enrollments`, undefined, { signal }),
    enabled: studentId !== '',
  })
}

export function useEnrollStudent(studentId: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (values: EnrollmentDraft) =>
      schoolApi.post<Enrollment>(`/school/students/${studentId}/enrollments`, values),
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: schoolKeys.enrollments(studentId) })
      void client.invalidateQueries({ queryKey: schoolKeys.student(studentId) })
    },
  })
}
