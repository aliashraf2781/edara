import type { SelectOption } from '~/ui/select'
import { useAcademicList } from './academics'
import { useAllExamPeriods } from './exam-periods'
import type { AcademicYear, Grade } from './types'
import { yearLabel } from './use-options'

/**
 * Every school has the same two terms in each of its academic years, so a bare
 * term name is ambiguous ("الترم الأول" once per year): a term always reads
 * "2025/2026 — الترم الأول".
 */
const YEAR_END_LABEL = 'نتيجة آخر العام'

/** The second term is where a year-end result is recorded, so it says so next to its name. */
const withYearEnd = (name: string, termNumber: number | null | undefined): string =>
  termNumber === 2 ? `${name} — ${YEAR_END_LABEL}` : name

const termLabel = (
  name: string,
  year: Pick<AcademicYear, 'code' | 'name'> | undefined,
  termNumber?: number | null,
): string => {
  const shown = withYearEnd(name, termNumber)
  return year ? `${yearLabel(year)} — ${shown}` : shown
}

/**
 * The terms a picker offers: those of the current academic year only (set by the platform
 * administrator, see `is_current`). Only when no year is marked current at all does it fall back
 * to every term, so the picker is never left empty.
 */
export function useAllExamPeriodOptions(): SelectOption[] {
  const list = useAllExamPeriods()
  const years = useAcademicList<AcademicYear>('academic-years', {})
  const yearById = new Map((years.data ?? []).map((year) => [year.id, year]))
  const current = (years.data ?? []).find((year) => year.is_current)
  return (list.data ?? [])
    .filter((term) => !current || term.academic_year_id === current.id)
    .map((term) => ({ term, year: yearById.get(term.academic_year_id) }))
    .sort(
      (a, b) =>
        (a.year?.code ?? '').localeCompare(b.year?.code ?? '') || (a.term.term ?? 0) - (b.term.term ?? 0),
    )
    .map(({ term, year }) => ({ value: term.id, label: termLabel(term.name, year, term.term) }))
}

/**
 * The terms of the school's current academic year, for the upload screen: the
 * year is implied (it is the school's "current" one, set in its academic-year
 * settings), so only the two terms are offered. Falls back to every term when
 * no year is marked current, so the picker is never empty for that reason.
 */
export function useCurrentYearTerms(): {
  year: AcademicYear | undefined
  options: SelectOption[]
  allOptions: SelectOption[]
} {
  const list = useAllExamPeriods()
  const years = useAcademicList<AcademicYear>('academic-years', {})
  const allOptions = useAllExamPeriodOptions()
  const year = (years.data ?? []).find((candidate) => candidate.is_current)
  if (!year) return { year, options: allOptions, allOptions }

  const mine = (list.data ?? [])
    .filter((term) => term.academic_year_id === year.id)
    .sort((a, b) => (a.term ?? 0) - (b.term ?? 0))
    .map((term) => ({ value: term.id, label: withYearEnd(term.name, term.term) }))
  return { year, options: mine.length > 0 ? mine : allOptions, allOptions }
}

/** Live id -> name lookups for table cells, replacing the old fixed mock curriculum. */
export function useCurriculumNames() {
  const grades = useAcademicList<Grade>('grades', {})
  const terms = useAllExamPeriods()
  const years = useAcademicList<AcademicYear>('academic-years', {})

  const gradeById = new Map((grades.data ?? []).map((grade) => [grade.id, grade.name]))
  const yearById = new Map((years.data ?? []).map((year) => [year.id, year]))
  const termById = new Map(
    (terms.data ?? []).map((term) => [term.id, termLabel(term.name, yearById.get(term.academic_year_id), term.term)]),
  )

  return {
    gradeName: (id: string) => gradeById.get(id) ?? id,
    termName: (id: string) => termById.get(id) ?? id,
  }
}
