import type { Locale } from '~/lib/i18n/locales'

export type TokenProvider = {
  getAccessToken: () => string | null
  /** Omitted by portals whose login issues no refresh token (school side). */
  refresh?: () => Promise<string | null>
  onSessionExpired: () => void
}

export type ApiClientOptions = {
  baseUrl: string
  tokens: TokenProvider
  getLocale: () => Locale
}

/** Sends, refreshes once on 401, and hands back the raw response. */
export function createDispatcher({ baseUrl, tokens, getLocale }: ApiClientOptions) {
  /** Single-flight: a burst of 401s triggers one refresh, not one per request. */
  let refreshInFlight: Promise<string | null> | null = null

  const runRefresh = () => {
    if (!tokens.refresh) return Promise.resolve(null)
    refreshInFlight ??= tokens.refresh().finally(() => {
      refreshInFlight = null
    })
    return refreshInFlight
  }

  const send = async (path: string, init: RequestInit, token: string | null) => {
    const headers = new Headers(init.headers)
    headers.set('Accept', 'application/json')
    headers.set('Accept-Language', getLocale())
    if (token) headers.set('Authorization', `Bearer ${token}`)
    return fetch(`${baseUrl}${path}`, { ...init, headers })
  }

  const dispatch = async (path: string, init: RequestInit): Promise<Response> => {
    let response = await send(path, init, tokens.getAccessToken())

    if (response.status === 401 && tokens.refresh) {
      const renewed = await runRefresh()
      if (renewed) response = await send(path, init, renewed)
    }

    if (response.status === 401) tokens.onSessionExpired()
    return response
  }

  return dispatch
}
