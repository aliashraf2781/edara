import type { StudentTermSubject } from '~/portals/admin/api/school-data-types'
import { pickInternationalSubjects } from '../subject-slots'

export type InternationalColumn = ReturnType<typeof pickInternationalSubjects>[number]

/** Grades 1–2 and prep/secondary (7+) carry a minimum-mark row; primary 3–6 do not. */
export const showsMinimumRow = (gradeLevel: number | undefined) =>
  gradeLevel === undefined || gradeLevel <= 2 || gradeLevel >= 7

/** Primary grades (1–6) print a rating row; preparatory and secondary (7+) omit it. */
export const showsRatingRow = (gradeLevel: number | undefined) =>
  gradeLevel === undefined || gradeLevel <= 6

/**
 * Ratings-only row when every recorded subject is qualitative; the numeric
 * table otherwise, and when nothing is recorded, so it can be filled by hand.
 */
export const isNumericInternational = (columns: readonly InternationalColumn[]) =>
  !columns.some(({ subject }) => subject !== null) ||
  columns.some(({ subject }) => subject?.grading_type === 'numeric')

export const hasNoRecord = (subject: StudentTermSubject | null) =>
  subject === null || (subject.score == null && subject.qualitative_rating == null && !subject.is_absent)
