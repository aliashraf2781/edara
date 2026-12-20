import type { TermRequest } from '~/portals/school/api/import-term-readers'
import type { SelectOption } from '~/ui/select'

/**
 * The server's own list wins once it has spoken (it can name terms the cached
 * list has not caught up with); otherwise the school's terms.
 */
export function buildTermOptions(
  termRequest: TermRequest | null,
  schoolTermOptions: readonly SelectOption[],
): readonly SelectOption[] {
  if (!termRequest || termRequest.availableTerms.length === 0) return schoolTermOptions

  const fromServer = termRequest.availableTerms.map((term) => ({ value: term.id, label: term.name }))
  // Prefer the current year's terms among the ones the server offers.
  const inCurrentYear = fromServer.filter((option) =>
    schoolTermOptions.some((mine) => mine.value === option.value),
  )
  return inCurrentYear.length > 0 ? inCurrentYear : fromServer
}
