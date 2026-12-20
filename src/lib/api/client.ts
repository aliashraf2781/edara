import type { Paginated } from './envelope'
import { createDispatcher, type ApiClientOptions, type TokenProvider } from './dispatcher'
import { ApiError } from './error'
import { normalizePage, pagePayload } from './normalize'
import { buildSearchParams, type QueryParams } from './query'
import { fallbackMessage, readEnvelope, unwrap } from './read-envelope'

export type { ApiClientOptions, TokenProvider }

type RequestInitLite = { signal?: AbortSignal }

export type ApiClient = ReturnType<typeof createApiClient>

export function createApiClient({ baseUrl, tokens, getLocale }: ApiClientOptions) {
  const dispatch = createDispatcher({ baseUrl, tokens, getLocale })

  const call = async <T,>(path: string, init: RequestInit): Promise<T> =>
    unwrap<T>(await dispatch(path, init))

  const withJson = (body: unknown, init: RequestInitLite): RequestInit =>
    body === undefined
      ? { ...init }
      : { ...init, body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } }

  return {
    get: <T,>(path: string, query?: QueryParams, init: RequestInitLite = {}) =>
      call<T>(`${path}${buildSearchParams(query)}`, { ...init, method: 'GET' }),

    /**
     * For paginated lists, whose `meta` and `links` sit beside `data` in the
     * envelope — `get` would drop them. Always resolves to a full page; an
     * empty or null payload becomes an empty page rather than an error.
     */
    getPage: async <T,>(
      path: string,
      query?: QueryParams,
      init: RequestInitLite = {},
      fallbackPerPage?: number,
    ): Promise<Paginated<T>> => {
      const response = await dispatch(`${path}${buildSearchParams(query)}`, { ...init, method: 'GET' })
      const envelope = await readEnvelope(response)
      return normalizePage<T>(pagePayload(envelope), fallbackPerPage)
    },

    post: <T,>(path: string, body?: unknown, init: RequestInitLite = {}) =>
      call<T>(path, { ...withJson(body, init), method: 'POST' }),

    /**
     * For actions whose own success sentence is the feedback: `post` would
     * return `data` alone, and for a `data: null` envelope that drops the
     * only thing worth showing. `message` is null when the server sent none.
     */
    postWithMessage: async <T,>(
      path: string,
      body?: unknown,
      init: RequestInitLite = {},
    ): Promise<{ data: T; message: string | null }> => {
      const response = await dispatch(path, { ...withJson(body, init), method: 'POST' })
      const envelope = await readEnvelope(response)
      // A 200 that is not our JSON envelope (captive portal, proxy page) is not
      // a success; only an explicit 204 may arrive without a body.
      if (envelope === null && response.status !== 204) {
        throw new ApiError(response.status, fallbackMessage(response.status))
      }
      return { data: (envelope?.data ?? null) as T, message: envelope?.message || null }
    },

    put: <T,>(path: string, body?: unknown, init: RequestInitLite = {}) =>
      call<T>(path, { ...withJson(body, init), method: 'PUT' }),

    del: <T,>(path: string, body?: unknown, init: RequestInitLite = {}) =>
      call<T>(path, { ...withJson(body, init), method: 'DELETE' }),

    /** Multipart. Never sets Content-Type — the boundary has to come from fetch. */
    upload: <T,>(path: string, form: FormData, init: RequestInitLite = {}) =>
      call<T>(path, { ...init, method: 'POST', body: form }),
  }
}
