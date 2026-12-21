import type { Locale } from './i18n/locales'

/** The API sends `YYYY-MM-DD HH:MM:SS`; media sends real ISO. Accept both. */
export const parseApiDate = (value: string | null | undefined): Date | null => {
  if (!value) return null
  const normalised = value.includes('T') ? value : value.replace(' ', 'T')
  const date = new Date(normalised)
  return Number.isNaN(date.getTime()) ? null : date
}

const dateFormatters = new Map<string, Intl.DateTimeFormat>()

const formatterFor = (locale: Locale, options: Intl.DateTimeFormatOptions, tag: string) => {
  const key = `${locale}:${tag}`
  let formatter = dateFormatters.get(key)
  if (!formatter) {
    // Latin digits in both locales: grades and IDs must stay comparable.
    formatter = new Intl.DateTimeFormat(`${locale}-u-nu-latn`, options)
    dateFormatters.set(key, formatter)
  }
  return formatter
}

/** Date pickers only understand `YYYY-MM-DD`; the API may send a full timestamp for the same day. */
export const toDateInput = (value: string | null | undefined): string => value?.match(/^\d{4}-\d{2}-\d{2}/)?.[0] ?? ''

export const formatDate = (value: string | null | undefined, locale: Locale): string => {
  const date = parseApiDate(value)
  if (!date) return '—'
  return formatterFor(locale, { year: 'numeric', month: 'short', day: '2-digit' }, 'date').format(date)
}

/** `timeZone` pins the clock to one zone (audit rows are filtered by Egypt days, so they are shown in Egypt time). */
export const formatDateTime = (value: string | null | undefined, locale: Locale, timeZone?: string): string => {
  const date = parseApiDate(value)
  if (!date) return '—'
  return formatterFor(
    locale,
    { year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', timeZone },
    timeZone ? `datetime:${timeZone}` : 'datetime',
  ).format(date)
}

/**
 * Decimals can arrive as JSON strings ("68.40"), so every numeric formatter
 * coerces first. Null, blanks and non-numeric text become null, never NaN.
 */
const toNumber = (value: unknown): number | null => {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : null
  }
  return null
}

export const formatNumber = (value: number | string | null | undefined): string => {
  const number = toNumber(value)
  return number === null ? '—' : String(number)
}

/** One decimal, because averages come back like 68.4 and 68.40 reads as false precision. */
export const formatScore = (value: number | string | null | undefined): string => {
  const number = toNumber(value)
  return number === null ? '—' : number.toFixed(1)
}

export const formatPercent = (
  part: number | string | null | undefined,
  whole: number | string | null | undefined,
): string => {
  const numerator = toNumber(part)
  const denominator = toNumber(whole)
  if (numerator === null || denominator === null || denominator <= 0) return '—'
  return `${((numerator / denominator) * 100).toFixed(1)}%`
}
