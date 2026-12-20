import { useQuery } from '@tanstack/react-query'
import type { QueryParams } from '~/lib/api/query'
import { adminApi } from './client'
import { adminKeys } from './keys'
import type { Tenant, TenantSummary } from './types'

export type TenantListParams = {
  page: number
  perPage: number
  search: string
  status: string
  provisioningStatus: string
}

const toQuery = (params: TenantListParams): QueryParams => ({
  page: params.page,
  per_page: params.perPage,
  search: params.search,
  sort: 'code',
  filter: { status: params.status, provisioning_status: params.provisioningStatus },
})

export function useTenantList(params: TenantListParams, enabled: boolean) {
  const query = toQuery(params)
  return useQuery({
    queryKey: adminKeys.tenantList(query),
    queryFn: async ({ signal }) =>
      adminApi.getPage<TenantSummary>('/admin/tenants', query, { signal }, params.perPage),
    enabled,
    // The previous page stays on screen while the next one loads, so the
    // table never collapses to a skeleton mid-pagination.
    placeholderData: (previous) => previous,
  })
}

export function useTenant(code: string, enabled: boolean) {
  return useQuery({
    queryKey: adminKeys.tenant(code),
    queryFn: ({ signal }) => adminApi.get<Tenant>(`/admin/tenants/${code}`, undefined, { signal }),
    enabled,
  })
}
