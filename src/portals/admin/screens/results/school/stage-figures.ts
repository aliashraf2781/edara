import type { AdminReference, SchoolStats } from '~/portals/admin/api/school-data-types'
import { totalsForGrades } from '../../documents/stages'
import { gradesInStage } from '../filters'

/** The stats endpoint only scopes by term, so the stage is applied to its per-grade breakdown here. */
export function stageFigures(
  figures: SchoolStats,
  reference: AdminReference | undefined,
  stage: string,
): SchoolStats {
  if (stage === '' || !reference) return figures

  const gradeIds = new Set(gradesInStage(reference, stage).map((grade) => grade.id))
  const subjectIds = new Set(
    reference.subjects.filter((subject) => gradeIds.has(subject.grade_id)).map((subject) => subject.id),
  )
  const byGrade = figures.byGrade.filter((grade) => gradeIds.has(grade.grade_id))
  const bySubject = figures.bySubject.filter((subject) => subjectIds.has(subject.subject_id))
  return { ...totalsForGrades(figures, byGrade), byGrade, bySubject }
}
