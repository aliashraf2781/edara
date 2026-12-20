import type { SelectOption } from '~/ui/select'
import { useAcademicList } from './academics'
import { useExamPeriods } from './exam-periods'
import type { AcademicYear, Classroom, EducationalStage, ExamPeriod, Grade, Subject } from './types'

type Named = { id: string; name: string; code?: string }

const toOptions = (rows: readonly Named[] | undefined): SelectOption[] =>
  (rows ?? []).map((row) => ({
    value: row.id,
    label: row.code ? `${row.code} — ${row.name}` : row.name,
  }))

/**
 * Pickers across Students, Results and Imports read the same cached reference
 * lists, so opening a form does not refetch what another screen already has.
 */
export function useYearOptions(): SelectOption[] {
  const list = useAcademicList<AcademicYear>('academic-years', {})
  return (list.data ?? []).map((year) => ({ value: year.id, label: yearLabel(year) }))
}

/**
 * An academic year always reads "2025/2026" — shown once (its code and name are
 * the same text), left-to-right even inside Arabic text, so the slash never
 * flips it into "2026/2025".
 */
export const yearLabel = (year: Pick<AcademicYear, 'code' | 'name'>): string => {
  const text = year.name && year.name !== year.code ? `${year.code} — ${year.name}` : year.code
  return `\u200E${text}\u200E`
}

export function useStageOptions(): SelectOption[] {
  const list = useAcademicList<EducationalStage>('educational-stages', {})
  return toOptions(list.data)
}

export function useGradeOptions(stageId?: string): SelectOption[] {
  const list = useAcademicList<Grade>(
    'grades',
    stageId ? { educational_stage_id: stageId } : {},
  )
  return toOptions(list.data)
}

export function useClassroomOptions(filters: {
  gradeId?: string
  academicYearId?: string
}): SelectOption[] {
  const list = useAcademicList<Classroom>('classrooms', {
    grade_id: filters.gradeId,
    academic_year_id: filters.academicYearId,
  })
  return toOptions(list.data)
}

export function useSubjectOptions(gradeId?: string): SelectOption[] {
  const list = useAcademicList<Subject>('subjects', gradeId ? { grade_id: gradeId } : {})
  return toOptions(list.data)
}

/** Raw subject records, e.g. so a picker can branch on `grading_type`. */
export function useSubjects(gradeId?: string) {
  return useAcademicList<Subject>('subjects', gradeId ? { grade_id: gradeId } : {})
}

export function useExamPeriodOptions(academicYearId: string): SelectOption[] {
  const list = useExamPeriods(academicYearId, academicYearId !== '')
  return toOptions(list.data as ExamPeriod[] | undefined)
}
