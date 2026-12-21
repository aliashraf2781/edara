import { useState } from 'react'
import { isAuthError } from '~/lib/api/error'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { cn } from '~/ui/cn'
import { DataTable } from '~/ui/data-table'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { Icon } from '~/ui/icon'
import { NoAccess } from '~/ui/no-access'
import { PageHeader } from '~/ui/page-header'
import { Pagination } from '~/ui/pagination'
import { paginationLabels } from '~/ui/pagination-labels'
import { adminText } from '~/portals/admin/admin.i18n'
import { AUDIT_PER_PAGE } from '~/portals/admin/api/audit-query'
import { useAuditEvents, useAuditLog } from '~/portals/admin/api/audit-log'
import { PERMISSION } from '~/portals/admin/api/permissions'
import { useTenantList } from '~/portals/admin/api/tenants'
import type { AuditLogEntry } from '~/portals/admin/api/types'
import { useAdminSession } from '~/portals/admin/auth/session-context'
import { AuditDetailDrawer } from './audit-detail-drawer'
import { AuditToolbar } from './audit-toolbar'
import { auditText } from './audit.i18n'
import { useAuditColumns } from './use-audit-columns'
import { useAuditFilters } from './use-audit-filters'

const SCHOOL_PICKER_SIZE = 100

export function AuditLogScreen() {
  const text = useDict(auditText)
  const shell = useDict(adminText)
  const { can } = useAdminSession()
  const allowed = can(PERMISSION.viewAuditLog)

  const events = useAuditEvents(allowed)
  const filters = useAuditFilters(events.data)
  const list = useAuditLog({ ...filters.applied, page: filters.page, perPage: AUDIT_PER_PAGE }, allowed)
  const tenants = useTenantList(
    { page: 1, perPage: SCHOOL_PICKER_SIZE, search: '', status: '', provisioningStatus: '' },
    allowed,
  )

  const [selected, setSelected] = useState<AuditLogEntry | null>(null)
  const groups = events.data ?? []
  const eventLabels = new Map(groups.flatMap((group) => group.events.map((item) => [item.event, item.label] as const)))
  const columns = useAuditColumns(eventLabels)

  // The server is the authority: a custom role may hold the permission and still get 403.
  if (!allowed || isAuthError(list.error)) {
    return <NoAccess title={text.title} description={shell.guard.noAccess} />
  }

  const schoolOptions = (tenants.data?.data ?? []).map((school) => ({
    value: school.code,
    label: `${school.name} (${school.code})`,
  }))
  const categoryOptions = groups.map((group) => ({ value: group.category, label: group.label }))
  const eventOptions = filters.eventsInScope.flatMap((group) =>
    group.events.map((item) => ({ value: item.event, label: item.label })),
  )
  const emptyAction = filters.isFiltered ? (
    <Button onClick={filters.clear}>
      <Icon name="close" className="size-4" />
      {text.filters.clear}
    </Button>
  ) : (
    <Button onClick={() => void list.refetch()} loading={list.isFetching}>
      {list.isFetching ? null : <Icon name="refresh" />}
      {text.refresh}
    </Button>
  )

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={text.title}
        description={text.description}
        actions={
          <Button onClick={() => void list.refetch()} loading={list.isFetching}>
            {list.isFetching ? null : <Icon name="refresh" />}
            {text.refresh}
          </Button>
        }
      />

      <AuditToolbar
        filters={filters}
        schoolOptions={schoolOptions}
        categoryOptions={categoryOptions}
        eventOptions={eventOptions}
      />

      {list.isError ? (
        <ErrorState error={list.error} onRetry={() => void list.refetch()} labels={shell.error} />
      ) : (
        <div className="flex flex-col gap-4">
          <div className={cn('transition-opacity duration-150', list.isFetching && !list.isLoading && 'opacity-65')}>
            <DataTable
              caption={text.title}
              columns={columns}
              rows={list.data?.data ?? []}
              rowKey={(row) => row.id}
              onRowActivate={setSelected}
              isLoading={list.isLoading}
              tall
              empty={
                <EmptyState
                  title={filters.isFiltered ? text.noResultsTitle : text.emptyTitle}
                  description={filters.isFiltered ? text.noResultsBody : text.emptyBody}
                  action={emptyAction}
                />
              }
            />
          </div>
          {list.data ? (
            <Pagination meta={list.data.meta} onPageChange={filters.setPage} labels={paginationLabels(shell.common)} />
          ) : null}
        </div>
      )}

      <AuditDetailDrawer entry={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
