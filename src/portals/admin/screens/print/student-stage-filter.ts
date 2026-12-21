import type { UseQueryResult } from '@tanstack/react-query'
import type { Paginated } from '~/lib/api/envelope'
import type { AdminReference, SchoolStudentRow } from '~/portals/admin/api/school-data-types'
import { STAGES, type StageId } from '../documents/stages'

export const isStageId = (value: string): value is StageId => STAGES.some((stage) => stage.id === value)

/** Grades that belong to a stage; every grade when no stage is chosen. */
export function gradesInStage(reference: AdminReference | undefined, stage: string) {
  const grades = reference?.grades ?? []
  const range = STAGES.find((row) => row.id === stage)
  if (!range) return grades
  return grades.filter((grade) => grade.level >= range.first && grade.level <= range.last)
}

/**
 * The students API filters by one grade, not a stage, so a stage with no grade
 * picked is applied to the page that came back.
 */
export function narrowToStage(
  query: UseQueryResult<Paginated<SchoolStudentRow>>,
  allowedGradeIds: ReadonlySet<string>,
): UseQueryResult<Paginated<SchoolStudentRow>> {
  if (!query.data) return query
  const data = query.data.data.filter((row) => allowedGradeIds.has(String(row.grade_id)))
  return { ...query, data: { ...query.data, data } } as UseQueryResult<Paginated<SchoolStudentRow>>
}
