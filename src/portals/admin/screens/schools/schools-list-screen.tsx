import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useDebouncedValue } from '~/lib/hooks/use-debounced-value'
import { useTableParams } from '~/lib/hooks/use-table-params'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { DataTable } from '~/ui/data-table'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { Icon } from '~/ui/icon'
import { NoAccess } from '~/ui/no-access'
import { PageHeader } from '~/ui/page-header'
import { Pagination } from '~/ui/pagination'
import { paginationLabels } from '~/ui/pagination-labels'
import { adminText } from '~/portals/admin/admin.i18n'
import { PERMISSION } from '~/portals/admin/api/permissions'
import { useTenantList } from '~/portals/admin/api/tenants'
import { useAdminSession } from '~/portals/admin/auth/session-context'
import { CurrentYearCard } from './current-year-card'
import { SchoolsToolbar } from './schools-toolbar'
import { schoolsText } from './schools.i18n'
import { StatusChangeDialog, type PendingStatusChange } from './status-change-dialog'
import { useSchoolColumns } from './use-school-columns'

const PER_PAGE = 20
const DEFAULTS = { search: '', status: '', provisioning: '' } as const

export function SchoolsListScreen() {
  const text = useDict(schoolsText)
  const shell = useDict(adminText)
  const { can } = useAdminSession()
  const navigate = useNavigate()
  const { values, page, setValue, setPage, clear } = useTableParams(DEFAULTS)
  const search = useDebouncedValue(values.search)
  const allowed = can(PERMISSION.viewTenants)
  const [pending, setPending] = useState<PendingStatusChange | null>(null)

  const list = useTenantList(
    { page, perPage: PER_PAGE, search, status: values.status, provisioningStatus: values.provisioning },
    allowed,
  )
  const columns = useSchoolColumns({
    onOpen: (school) => navigate(`/admin/schools/${school.code}`),
    onChangeStatus: setPending,
  })

  if (!allowed) return <NoAccess title={shell.nav.schools} description={shell.guard.noAccess} />

  const hasFilters = values.search !== '' || values.status !== '' || values.provisioning !== ''
  const newSchoolButton = can(PERMISSION.createTenant) ? (
    <Button variant="primary" onClick={() => navigate('/admin/schools/new')}>
      <Icon name="plus" />
      {text.newSchool}
    </Button>
  ) : null
  const emptyAction = hasFilters ? <Button onClick={clear}>{text.clearFilters}</Button> : newSchoolButton

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={text.title} description={text.description} actions={newSchoolButton} />

      <CurrentYearCard />

      <SchoolsToolbar
        search={values.search}
        status={values.status}
        provisioning={values.provisioning}
        onChange={setValue}
      />

      {list.isError ? (
        <ErrorState error={list.error} onRetry={() => void list.refetch()} labels={shell.error} />
      ) : (
        <>
          <DataTable
            caption={text.title}
            columns={columns}
            rows={list.data?.data ?? []}
            rowKey={(row) => row.id}
            onRowActivate={(row) => navigate(`/admin/schools/${row.code}`)}
            isLoading={list.isLoading}
            tall
            empty={
              <EmptyState
                title={hasFilters ? text.noResultsTitle : text.emptyTitle}
                description={hasFilters ? text.noResultsBody : text.emptyBody}
                action={emptyAction}
              />
            }
          />
          {list.data ? (
            <Pagination meta={list.data.meta} onPageChange={setPage} labels={paginationLabels(shell.common)} />
          ) : null}
        </>
      )}

      <StatusChangeDialog pending={pending} onClose={() => setPending(null)} />
    </div>
  )
}
