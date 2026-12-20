import { subjectsForGrade } from '~/lib/curriculum'
import type { GradingType, Result } from '~/portals/school/api/types'

export type SubjectRow = {
  subject_id: string
  subject_name: string
  grading_type: GradingType
  total: number
  passed: number
  /** Null for the pass/fail subjects, which carry no mark to average. */
  average: number | null
}

/** Folds one page of a grade's marks into a per-subject total, pass count and mean. */
export function subjectRows(marks: readonly Result[], gradeId: string): SubjectRow[] {
  return subjectsForGrade(gradeId).map((subject) => {
    const own = marks.filter((mark) => mark.subject_id === subject.id)
    const scored = own.filter((mark) => mark.score !== null)
    return {
      subject_id: subject.id,
      subject_name: subject.name,
      grading_type: subject.grading_type,
      total: own.length,
      passed: own.filter((mark) => mark.passed).length,
      average:
        subject.grading_type === 'qualitative' || scored.length === 0
          ? null
          : scored.reduce((sum, mark) => sum + (mark.score ?? 0), 0) / scored.length,
    }
  })
}
