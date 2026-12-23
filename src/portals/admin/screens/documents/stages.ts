import type { GradeStat, SchoolStats } from '~/portals/admin/api/school-data-types'
import { gradeLevelFromName } from '../results/grade-name'

export type StageId = 'primary' | 'preparatory' | 'secondary'

/** Grade levels per stage, matching the 1–6 / 7–9 / 10–12 split used on the extract. */
export const STAGES: readonly { id: StageId; first: number; last: number }[] = [
  { id: 'primary', first: 1, last: 6 },
  { id: 'preparatory', first: 7, last: 9 },
  { id: 'secondary', first: 10, last: 12 },
]

export const isLevelInStage = (level: number | undefined, stage: StageId) => {
  const range = STAGES.find((row) => row.id === stage)!
  return level !== undefined && level >= range.first && level <= range.last
}

/** A school's headline figures recounted from just these grades; zeroes when there are none. */
export function totalsForGrades(row: SchoolStats, grades: readonly GradeStat[]): SchoolStats {
  const results = grades.reduce((sum, grade) => sum + grade.total, 0)
  const passed = grades.reduce((sum, grade) => sum + grade.passed, 0)
  const weighted = grades.reduce((sum, grade) => sum + grade.average * grade.total, 0)
  return {
    ...row,
    students: grades.reduce((sum, grade) => sum + grade.students, 0),
    results,
    passed,
    passRate: results > 0 ? passed / results : 0,
    average: results > 0 ? weighted / results : 0,
  }
}

/**
 * A school's figures narrowed to one stage, or null when it has no marks there.
 * Without a per-grade breakdown the stage cannot be told apart, so the school-wide figures stand.
 */
export function statsForStage(row: SchoolStats, stage: StageId): SchoolStats | null {
  if (row.byGrade.length === 0) return row.results > 0 ? row : null

  const grades = row.byGrade.filter(
    (grade) => isLevelInStage(gradeLevelFromName(grade.grade_name), stage) && grade.total > 0,
  )
  return grades.length > 0 ? totalsForGrades(row, grades) : null
}
