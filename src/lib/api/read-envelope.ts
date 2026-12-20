import type { ApiEnvelope } from './envelope'
import { ApiError, readErrorExtras, readFieldErrors } from './error'

const STATUS_FALLBACK: Record<number, string> = {
  401: 'Your session has ended. Sign in again to continue.',
  403: 'You do not have access to this.',
  404: 'That record no longer exists.',
  429: 'Too many requests.',
  500: 'The server could not complete this request.',
}

export const fallbackMessage = (status: number) =>
  STATUS_FALLBACK[status] ?? `Request failed (${status}).`

const readRetryAfter = (response: Response): number | null => {
  if (response.status !== 429) return null
  const header = Number(response.headers.get('Retry-After'))
  return Number.isFinite(header) && header > 0 ? header : null
}

/** The envelope as received, including the top-level `meta`/`links` of paginated lists. */
type RawEnvelope = ApiEnvelope<unknown> & { meta?: unknown; links?: unknown }

export async function readEnvelope(response: Response): Promise<RawEnvelope | null> {
  if (response.status === 204) return null

  let envelope: RawEnvelope | null
  try {
    envelope = (await response.json()) as RawEnvelope
  } catch {
    envelope = null
  }

  if (!response.ok || envelope?.success === false) {
    throw new ApiError(
      response.status,
      envelope?.message || fallbackMessage(response.status),
      readFieldErrors(envelope?.data),
      readRetryAfter(response),
      readErrorExtras(envelope?.data),
    )
  }

  return envelope
}

export const unwrap = async <T,>(response: Response): Promise<T> =>
  ((await readEnvelope(response))?.data ?? null) as T
