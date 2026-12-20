import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { roleNames } from '~/lib/api/normalize'
import { adminApi } from './client'
import { adminKeys } from './keys'
import type { Role } from './types'

/** Spatie may serialise permissions as models too; the UI wants names. */
const normalizeRole = (role: Role): Role => ({
  ...role,
  permissions: roleNames(role.permissions),
})

export function useGlobalRoles(enabled: boolean) {
  return useQuery({
    queryKey: adminKeys.roles(),
    queryFn: async ({ signal }) => {
      const roles = await adminApi.get<Role[] | null>('/roles', undefined, { signal })
      return (roles ?? []).map(normalizeRole)
    },
    enabled,
    // Roles and their permissions change rarely; refetching per screen is waste.
    staleTime: 10 * 60 * 1000,
  })
}

export type RoleInput = { name: string; permissions: string[] }

/** A role change alters user chips and possibly the caller's own permissions. */
const refreshAfterRoleChange = (client: ReturnType<typeof useQueryClient>) => {
  void client.invalidateQueries({ queryKey: adminKeys.roles() })
  void client.invalidateQueries({ queryKey: adminKeys.users() })
  void client.invalidateQueries({ queryKey: adminKeys.identity() })
}

export function useCreateRole() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async (input: RoleInput) => normalizeRole(await adminApi.post<Role>('/roles', input)),
    onSuccess: () => refreshAfterRoleChange(client),
  })
}

/** `permissions` replaces the role's permission set (sync). */
export function useUpdateRole() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...body }: RoleInput & { id: number }) =>
      normalizeRole(await adminApi.post<Role>(`/roles/${id}`, body)),
    onSuccess: () => refreshAfterRoleChange(client),
  })
}

export function useDeleteRole() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => adminApi.del<null>(`/roles/${id}`),
    onSuccess: () => refreshAfterRoleChange(client),
  })
}
