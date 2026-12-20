import { isValidationError } from '~/lib/api/error'

/** A term the school can import into, as the term-unclear 422 lists them. */
export type AvailableTerm = { id: string; name: string; term: number | null }

export type TermRequest = {
  /** The server's own sentence (`data.term_id[0]`), already localised. */
  message: string | null
  /** Empty when the server sent none; the screen then falls back to the school's own terms. */
  availableTerms: AvailableTerm[]
}

export const readAvailableTerms = (value: unknown): AvailableTerm[] => {
  if (!Array.isArray(value)) return []
  return value.flatMap((entry): AvailableTerm[] => {
    if (typeof entry !== 'object' || entry === null) return []
    const { id, name, term } = entry as Record<string, unknown>
    const validId = typeof id === 'number' || (typeof id === 'string' && id !== '')
    if (!validId || typeof name !== 'string') return []
    return [{ id: String(id), name, term: typeof term === 'number' ? term : null }]
  })
}

/**
 * Reads the 422 an upload without `term_id` gets when the sheet does not name
 * its term. `termCheck` and `availableTerms` ride inside `data` next to the
 * field error but are an object and an array of objects, so `ApiError` keeps
 * them in `extras` and only `term_id` is a field error. Null for any other
 * failure, including a 422 about some other field.
 */
export function readTermRequest(error: unknown): TermRequest | null {
  if (!isValidationError(error) || !error.fieldErrors.term_id) return null
  return {
    message: error.fieldErrors.term_id[0] ?? null,
    availableTerms: readAvailableTerms(error.extras?.availableTerms),
  }
}

export type TermCheckStatus = 'match' | 'mismatch' | 'unverified'

export type TermCheck = {
  status: TermCheckStatus
  /** The server's advice sentence, already localised. */
  message: string | null
  /** The term the sheet seems to be for; null when nothing was found. */
  detected: { term: number | null; name: string } | null
  /** Every term the school can switch to. */
  availableTerms: AvailableTerm[]
}

const STATUSES: readonly string[] = ['match', 'mismatch', 'unverified']

/** Null for anything that is not a recognisable `termCheck`, so the UI shows nothing. */
export function readTermCheck(data: unknown): TermCheck | null {
  if (typeof data !== 'object' || data === null) return null
  const { termCheck, availableTerms } = data as Record<string, unknown>
  if (typeof termCheck !== 'object' || termCheck === null) return null
  const { status, message, detected } = termCheck as Record<string, unknown>
  if (typeof status !== 'string' || !STATUSES.includes(status)) return null

  let found: TermCheck['detected'] = null
  if (typeof detected === 'object' && detected !== null) {
    const { term, name } = detected as Record<string, unknown>
    if (typeof name === 'string') found = { term: typeof term === 'number' ? term : null, name }
  }

  return {
    status: status as TermCheckStatus,
    message: typeof message === 'string' && message !== '' ? message : null,
    detected: found,
    availableTerms: readAvailableTerms(availableTerms),
  }
}
