import type { AdminReference } from '~/portals/admin/api/school-data-types'
import { isLevelInStage, type StageId } from '../documents/stages'
import { resolveGradeLevel } from './grade-name'

export type FilterKey = 'term' | 'stage' | 'grade' | 'classroom' | 'subject' | 'search'
export type FilterValues = Record<FilterKey, string>

export function gradesInStage(reference: AdminReference | undefined, stage: string) {
  const grades = reference?.grades ?? []
  if (stage === '') return grades
  return grades.filter((grade) =>
    isLevelInStage(resolveGradeLevel({ gradeLevel: grade.level, gradeName: grade.name }), stage as StageId),
  )
}

/**
 * A grade outside the picked stage is dropped. Likewise a classroom or subject
 * belonging to another grade would filter the table to nothing. It is resolved rather than written
 * back, because `setSearchParams` does not compose within one handler — two
 * writes in a row would keep only the last.
 */
export function narrowFilters(
  reference: AdminReference | undefined,
  values: FilterValues,
): FilterValues {
  if (!reference || values.grade === '') return values
  // The API sends numeric ids while filter values come from the URL as strings,
  // so every comparison goes through String().
  if (!gradesInStage(reference, values.stage).some((grade) => String(grade.id) === values.grade)) {
    return { ...values, grade: '', classroom: '', subject: '' }
  }

  const inGrade = (list: readonly { id: string; grade_id: string }[], id: string) =>
    id === '' || list.some((row) => String(row.id) === id && String(row.grade_id) === values.grade)

  return {
    ...values,
    classroom: inGrade(reference.classrooms, values.classroom) ? values.classroom : '',
    subject: inGrade(reference.subjects, values.subject) ? values.subject : '',
  }
}
