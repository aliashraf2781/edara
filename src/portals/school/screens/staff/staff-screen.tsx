import { useState } from 'react'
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
import { SearchInput } from '~/ui/search-input'
import { useStaffList } from '~/portals/school/api/staff'
import type { SchoolUser } from '~/portals/school/api/types'
import { useSchoolSession } from '~/portals/school/auth/session-context'
import { schoolText } from '~/portals/school/school.i18n'
import { DeleteStaffDialog } from './delete-staff-dialog'
import { StaffDrawer } from './staff-drawer'
import { StaffRolesDrawer } from './staff-roles-drawer'
import { staffText } from './staff.i18n'
import { useStaffColumns } from './use-staff-columns'

const PER_PAGE = 20
const DEFAULTS = { search: '' } as const

export function StaffScreen() {
  const text = useDict(staffText)
  const shell = useDict(schoolText)
  const { can, user: me } = useSchoolSession()
  const { values, page, setValue, setPage } = useTableParams(DEFAULTS)
  const search = useDebouncedValue(values.search)
  const list = useStaffList({ page, perPage: PER_PAGE, search }, can.canManageStaff)

  // `{ staff: null }` is the create form; `null` means the drawer is closed.
  const [editing, setEditing] = useState<{ staff: SchoolUser | null } | null>(null)
  const [syncing, setSyncing] = useState<SchoolUser | null>(null)
  const [removing, setRemoving] = useState<SchoolUser | null>(null)
  const columns = useStaffColumns({
    meId: me.id,
    onEdit: (staff) => setEditing({ staff }),
    onEditRoles: setSyncing,
    onRemove: setRemoving,
  })

  if (!can.canManageStaff) return <NoAccess title={text.title} description={shell.guard.noAccess} />

  const isSearching = values.search !== ''
  const openCreate = () => setEditing({ staff: null })

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={text.title}
        description={text.description}
        actions={
          <Button variant="primary" onClick={openCreate}>
            <Icon name="plus" />
            {text.newStaff}
          </Button>
        }
      />

      <SearchInput
        label={text.searchLabel}
        value={values.search}
        onChange={(event) => setValue('search', event.target.value)}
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
            isLoading={list.isLoading}
            empty={
              <EmptyState
                title={isSearching ? text.noResultsTitle : text.emptyTitle}
                description={isSearching ? text.noResultsBody : text.emptyBody}
                action={
                  isSearching ? null : (
                    <Button variant="primary" onClick={openCreate}>
                      {text.newStaff}
                    </Button>
                  )
                }
              />
            }
          />
          {list.data ? (
            <Pagination meta={list.data.meta} onPageChange={setPage} labels={paginationLabels(shell.common)} />
          ) : null}
        </>
      )}

      <StaffDrawer open={editing !== null} staff={editing?.staff ?? null} onClose={() => setEditing(null)} />
      {/* Keyed by staff member, so switching rows resets the ticked roles. */}
      {syncing ? <StaffRolesDrawer key={syncing.id} staff={syncing} onClose={() => setSyncing(null)} /> : null}
      <DeleteStaffDialog staff={removing} onClose={() => setRemoving(null)} />
    </div>
  )
}
