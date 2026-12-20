import type { QueryParams } from '~/lib/api/query'
import type { UserStatus } from './types'

export const USER_STATUSES: readonly UserStatus[] = [
  'pending',
  'active',
  'suspended',
  'rejected',
  'banned',
]

export const USER_SORTS = ['-created_at', 'created_at', 'name', '-name', 'id', '-id'] as const
export type UserSort = (typeof USER_SORTS)[number]
export const isUserSort = (value: string): value is UserSort =>
  (USER_SORTS as readonly string[]).includes(value)

export type UserListParams = {
  page: number
  perPage: number
  search: string
  status: string
  role: string
  email: string
  sort: string
}

export const toUserQuery = (params: UserListParams): QueryParams => ({
  page: params.page,
  per_page: params.perPage,
  search: params.search.trim(),
  // Only sorts the guide lists are sent; anything else (a hand-edited URL)
  // falls back to the server default instead of causing a 422.
  sort: isUserSort(params.sort) ? params.sort : undefined,
  filter: { status: params.status, email: params.email.trim(), 'roles.name': params.role },
})
