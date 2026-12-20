/** The search param the print screen reads to choose which form to show. */
export const EXTRACT_KIND_PARAM = 'kind'

export type ExtractKind = 'standard' | 'international'

export const parseExtractKind = (value: string): ExtractKind =>
  value === 'international' ? 'international' : 'standard'

export const extractPath = (code: string, studentId: string, kind: ExtractKind = 'standard') => {
  const path = `/admin/schools/${code}/students/${studentId}/print`
  return kind === 'international' ? `${path}?${EXTRACT_KIND_PARAM}=international` : path
}

/**
 * The international form exists for primary only. A grade that could not be
 * read is allowed through: the form's blanks are then filled in by hand.
 */
export const canIssueInternational = (level: number | undefined) =>
  level === undefined || (level >= 1 && level <= 6)
