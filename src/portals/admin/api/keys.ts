import type { QueryParams } from '~/lib/api/query'

/** Every admin cache entry hangs off one root, so logout can drop it wholesale. */
export const adminKeys = {
  all: ['admin'] as const,
  identity: () => [...adminKeys.all, 'identity'] as const,
  profile: () => [...adminKeys.all, 'profile'] as const,
  currentYear: () => [...adminKeys.all, 'current-year'] as const,
  platformYears: () => [...adminKeys.all, 'platform-years'] as const,
  tenants: () => [...adminKeys.all, 'tenants'] as const,
  tenantList: (params: QueryParams) => [...adminKeys.tenants(), 'list', params] as const,
  tenant: (code: string) => [...adminKeys.tenants(), 'detail', code] as const,
  users: () => [...adminKeys.all, 'users'] as const,
  userList: (params: QueryParams) => [...adminKeys.users(), 'list', params] as const,
  roles: () => [...adminKeys.all, 'roles'] as const,
  audit: () => [...adminKeys.all, 'audit-logs'] as const,
  // `description` is translated server-side, so the locale is part of the key.
  auditLogs: (params: QueryParams, locale: string) => [...adminKeys.audit(), 'list', locale, params] as const,
  auditEvents: (locale: string) => [...adminKeys.audit(), 'events', locale] as const,
  reference: (code: string) => [...adminKeys.all, 'reference', code] as const,
  insights: () => [...adminKeys.all, 'insights'] as const,
  schoolInsights: (termId: string) => [...adminKeys.insights(), 'schools', termId] as const,
  schoolStats: (code: string, termId: string) =>
    [...adminKeys.insights(), 'stats', code, termId] as const,
  schoolStudents: (code: string, params: QueryParams) =>
    [...adminKeys.insights(), 'students', code, params] as const,
  schoolStudent: (code: string, id: string) =>
    [...adminKeys.insights(), 'student', code, id] as const,
  schoolResults: (code: string, params: QueryParams) =>
    [...adminKeys.insights(), 'results', code, params] as const,
}
