import type { ReferenceTerm, StudentTermStats } from '~/portals/admin/api/school-data-types'
import { toArabicDigits } from '../arabic-digits'
import { WITHIN_STAGE_ORDINAL } from '../grade-name'
import { yearRange } from '~/portals/admin/screens/print/academic-year'

/** Egyptian grades restart the ordinal at each stage: 1–6 ابتدائي · 7–9 اعدادي · 10–12 ثانوي. */
export type GradeStage = {
  /** Word inside «الصف [ordinal] …», e.g. الثاني */
  ordinal: string
  /** Stage noun printed after the ordinal, e.g. الابتدائي */
  stage: string
}

const STAGES = [
  { first: 1, last: 6, stage: 'الابتدائي' },
  { first: 7, last: 9, stage: 'الاعدادي' },
  { first: 10, last: 12, stage: 'الثانوي' },
] as const

export function gradeAtLevel(level: number | undefined): GradeStage | undefined {
  const match = STAGES.find(({ first, last }) => level !== undefined && level >= first && level <= last)
  if (!match || level === undefined) return undefined
  return { ordinal: WITHIN_STAGE_ORDINAL[level - match.first + 1]!, stage: match.stage }
}

export function termNumberOf(
  term: StudentTermStats,
  referenceTerms: readonly ReferenceTerm[],
): number | undefined {
  const listed = referenceTerms.find((row) => row.id === term.term_id)?.term
  if (listed === 1 || listed === 2) return listed
  if (/ثان|second/i.test(term.term_name)) return 2
  if (/أول|اول|first/i.test(term.term_name)) return 1
  return undefined
}

/** ٢٠٢٥ / ٢٠٢٦ as whole years (never `٢٠`+`٢٦`, which RTL paints as ٢٦٢٠). */
export function academicYears(academicYearId: string | undefined) {
  const { from, to } = yearRange(academicYearId)
  return from === '' ? null : { from: toArabicDigits(from), to: toArabicDigits(to) }
}
