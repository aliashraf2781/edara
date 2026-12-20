/** The search param the print screen reads to choose which form to show. */
export const EXTRACT_KIND_PARAM = 'kind'

export type ExtractKind = 'standard' | 'international'

export const parseExtractKind = (value: string): ExtractKind =>
  value === 'international' ? 'international' : 'standard'

export const extractPath = (code: string, studentId: string, kind: ExtractKind = 'standard') => {
  const path = `/admin/schools/${code}/students/${studentId}/print`
  return kind === 'international' ? `${path}?${EXTRACT_KIND_PARAM}=international` : path
}

const INTERNATIONAL_LEVELS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 10, 11])

/**
 * The international form exists for primary (1–6), preparatory (1–2), and
 * secondary (1–2) — certificate years (9 and 12) are excluded. An unread grade
 * is allowed through: the form's blanks are then filled in by hand.
 */
export const canIssueInternational = (level: number | undefined) =>
  level === undefined || INTERNATIONAL_LEVELS.has(level)
