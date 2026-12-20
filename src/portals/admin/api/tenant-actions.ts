import { useMutation, useQueryClient } from '@tanstack/react-query'
import { adminApi } from './client'
import { adminKeys } from './keys'
import type { ProvisionResult, Tenant, TenantCreateResult } from './types'

/**
 * Creation is a single request that creates the record and activates it.
 * `code` is server-generated (e.g. `SCH-IR4QGT`) and never sent;
 * contact_phone/governorate/address are not accepted here either — they
 * are set afterward via `useUpdateTenant`. There is no per-school database.
 */
export type TenantDraft = {
  name: string
  admin_email: string
  admin_password: string
}

export function useCreateTenant() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (draft: TenantDraft) => adminApi.post<TenantCreateResult>('/admin/tenants', draft),
    onSuccess: () => client.invalidateQueries({ queryKey: adminKeys.tenants() }),
  })
}

export type TenantUpdate = {
  name?: string
  contact_email?: string
  contact_phone?: string
  governorate?: string
  address?: string
}

export function useUpdateTenant(code: string) {
  const client = useQueryClient()
  return useMutation({
    // `code` is immutable and rejected if sent.
    mutationFn: (update: TenantUpdate) => adminApi.post<Tenant>(`/admin/tenants/${code}`, update),
    onSuccess: (tenant) => {
      client.setQueryData(adminKeys.tenant(code), tenant)
      void client.invalidateQueries({ queryKey: adminKeys.tenants() })
    },
  })
}

export function useProvisionTenant(code: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: () => adminApi.post<ProvisionResult>(`/admin/tenants/${code}/provision`),
    onSuccess: (result) => {
      client.setQueryData(adminKeys.tenant(code), result.tenant)
      void client.invalidateQueries({ queryKey: adminKeys.tenants() })
    },
  })
}

export function useTenantStatusChange(code: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (action: 'activate' | 'deactivate') =>
      adminApi.post<Tenant>(`/admin/tenants/${code}/${action}`),
    onSuccess: () => client.invalidateQueries({ queryKey: adminKeys.tenants() }),
  })
}

/** The password is never returned — the caller already holds what the admin typed. */
export function useChangeTenantPassword(code: string) {
  return useMutation({
    mutationFn: (password: string) =>
      adminApi.post<{ loginEmail: string }>(`/admin/tenants/${code}/password`, { password }),
  })
}

export function useDeleteTenant() {
  const client = useQueryClient()
  return useMutation({
    // Soft-deletes the registry record only.
    mutationFn: (code: string) => adminApi.del<null>(`/admin/tenants/${code}`),
    onSuccess: () => client.invalidateQueries({ queryKey: adminKeys.tenants() }),
  })
}
