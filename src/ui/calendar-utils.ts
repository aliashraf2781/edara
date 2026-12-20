import type { Locale } from '~/lib/i18n/locales'

export interface CalendarCell {
  iso: string
  day: number
  inMonth: boolean
}

export function formatIsoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export function parseIsoDate(value: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim())
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2]) - 1
  const day = Number(match[3])
  if (month < 0 || month > 11 || day < 1 || day > 31) return null
  return { year, month, day }
}

export function todayIso(): string {
  const now = new Date()
  return formatIsoDate(now.getFullYear(), now.getMonth(), now.getDate())
}

export function shiftMonth(year: number, month: number, delta: number): { year: number; month: number } {
  const date = new Date(year, month + delta, 1)
  return { year: date.getFullYear(), month: date.getMonth() }
}

export function getMonthGrid(year: number, month: number, weekStart: number): CalendarCell[] {
  const firstOfMonth = new Date(year, month, 1)
  const leading = (firstOfMonth.getDay() - weekStart + 7) % 7
  const start = new Date(year, month, 1 - leading)
  const cells: CalendarCell[] = []

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index)
    cells.push({
      iso: formatIsoDate(date.getFullYear(), date.getMonth(), date.getDate()),
      day: date.getDate(),
      inMonth: date.getMonth() === month,
    })
  }
  return cells
}

export function getWeekdayLabels(locale: Locale, weekStart: number): string[] {
  const formatter = new Intl.DateTimeFormat(`${locale}-u-nu-latn`, { weekday: 'short' })
  // 2024-01-07 is a Sunday.
  return Array.from({ length: 7 }, (_, index) => {
    const day = (weekStart + index) % 7
    return formatter.format(new Date(2024, 0, 7 + day))
  })
}

export function getMonthOptions(locale: Locale): { value: string; label: string }[] {
  const formatter = new Intl.DateTimeFormat(`${locale}-u-nu-latn`, { month: 'long' })
  return Array.from({ length: 12 }, (_, month) => ({
    value: String(month),
    label: formatter.format(new Date(2024, month, 1)),
  }))
}

export function getYearOptions(centerYear: number): { value: string; label: string }[] {
  const minYear = Math.min(1950, centerYear - 10)
  const maxYear = Math.max(new Date().getFullYear() + 10, centerYear + 10)
  const options: { value: string; label: string }[] = []
  for (let year = maxYear; year >= minYear; year -= 1) {
    options.push({ value: String(year), label: String(year) })
  }
  return options
}
