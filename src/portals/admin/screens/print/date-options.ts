import type { SelectOption } from '~/ui/select'

const DAYS_IN_MONTH_MAX = 31
const MONTHS_IN_YEAR = 12
const YEARS_BEFORE_NOW = 10
const YEAR_WINDOW = 12
const TWO_DIGIT_YEAR_BASE = 2000
const GRADE_WORDS = [
  'الأول الابتدائي',
  'الثاني الابتدائي',
  'الثالث الابتدائي',
  'الرابع الابتدائي',
  'الخامس الابتدائي',
  'السادس الابتدائي',
  'الأول الاعدادي',
  'الثاني الاعدادي',
  'الثالث الاعدادي',
  'الأول الثانوي',
  'الثاني الثانوي (علمي)',
  'الثاني الثانوي (علمي علوم)',
  'الثاني الثانوي (علمي رياضة)',
  'الثاني الثانوي (أدبي)',
  'الثالث الثانوي',
] as const

const numberOptions = (count: number): SelectOption[] =>
  Array.from({ length: count }, (_, index) => {
    const value = String(index + 1)
    return { value, label: value }
  })

export const DAY_OPTIONS = numberOptions(DAYS_IN_MONTH_MAX)
export const MONTH_OPTIONS = numberOptions(MONTHS_IN_YEAR)

/** The grade words, plus a value already on the form that is not one of them. */
export function gradeOptions(current: string): SelectOption[] {
  const options = GRADE_WORDS.map((value) => ({ value, label: value }))
  const isKnown = (GRADE_WORDS as readonly string[]).includes(current)
  return current !== '' && !isKnown ? [{ value: current, label: current }, ...options] : options
}

export type YearMode = 'full' | 'short'

/** A window of recent years; `short` mode stores only the last two digits. */
export function yearOptions(mode: YearMode, current: string): SelectOption[] {
  const thisYear = new Date().getFullYear()
  const years = Array.from({ length: YEAR_WINDOW }, (_, index) => thisYear - YEARS_BEFORE_NOW + index)
  const currentFull = current === '' ? NaN : mode === 'full' ? Number(current) : TWO_DIGIT_YEAR_BASE + Number(current)
  if (Number.isFinite(currentFull) && !years.includes(currentFull)) {
    years.push(currentFull)
    years.sort((a, b) => a - b)
  }
  return years.map((year) => {
    const value = mode === 'full' ? String(year) : String(year).slice(-2)
    return { value, label: value }
  })
}
