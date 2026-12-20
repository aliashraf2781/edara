import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { roleNames } from '~/lib/api/normalize'
import { adminApi } from './client'
import { adminKeys } from './keys'
import type { GlobalUser, UserStatus } from './types'
import { toUserQuery, type UserListParams } from './user-query'

const normalizeUser = (user: GlobalUser): GlobalUser => ({
  ...user,
  roles: roleNames(user.roles),
})

/**
 * Global users and roles live at /users and /roles, not under /admin — a
 * deliberate split in the API, not an oversight.
 */
export function useGlobalUserList(params: UserListParams, enabled: boolean) {
  const query = toUserQuery(params)
  return useQuery({
    queryKey: adminKeys.userList(query),
    queryFn: async ({ signal }) => {
      const page = await adminApi.getPage<GlobalUser>('/users', query, { signal }, params.perPage)
      return { ...page, data: page.data.map(normalizeUser) }
    },
    enabled,
    placeholderData: (previous) => previous,
  })
}

export type CreateUserInput = {
  name: string
  email: string
  password: string
  password_confirmation: string
  roles?: string[]
}

export function useCreateGlobalUser() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async (input: CreateUserInput) =>
      normalizeUser(await adminApi.post<GlobalUser>('/users', input)),
    onSuccess: () => client.invalidateQueries({ queryKey: adminKeys.users() }),
  })
}

/** Send only what changed. `roles`, when present, REPLACES the whole set. */
export type UpdateUserInput = {
  id: string
  name?: string
  email?: string
  password?: string
  password_confirmation?: string
  roles?: string[]
}

export function useUpdateGlobalUser() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...body }: UpdateUserInput) =>
      normalizeUser(await adminApi.post<GlobalUser>(`/users/${id}`, body)),
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: adminKeys.users() })
      // Editing yourself can change your own permissions or name.
      void client.invalidateQueries({ queryKey: adminKeys.identity() })
    },
  })
}

export function useGlobalUserStatus() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: UserStatus }) =>
      normalizeUser(await adminApi.post<GlobalUser>(`/users/${id}/status`, { status })),
    onSuccess: () => client.invalidateQueries({ queryKey: adminKeys.users() }),
  })
}

export function useDeleteGlobalUser() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => adminApi.del<null>(`/users/${id}`),
    onSuccess: () => client.invalidateQueries({ queryKey: adminKeys.users() }),
  })
}
