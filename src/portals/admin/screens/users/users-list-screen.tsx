import { useState } from 'react'
import { useDebouncedValue } from '~/lib/hooks/use-debounced-value'
import { useTableParams } from '~/lib/hooks/use-table-params'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { DataTable } from '~/ui/data-table'
import { ConfirmDialog } from '~/ui/dialog'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { Icon } from '~/ui/icon'
import { NoAccess } from '~/ui/no-access'
import { PageHeader } from '~/ui/page-header'
import { Pagination } from '~/ui/pagination'
import { paginationLabels } from '~/ui/pagination-labels'
import { adminText } from '~/portals/admin/admin.i18n'
import { PERMISSION } from '~/portals/admin/api/permissions'
import type { GlobalUser, UserStatus } from '~/portals/admin/api/types'
import { USER_STATUSES } from '~/portals/admin/api/user-query'
import { useGlobalRoles } from '~/portals/admin/api/roles'
import { useGlobalUserList } from '~/portals/admin/api/users'
import { useAdminSession } from '~/portals/admin/auth/session-context'
import { CreateUserDrawer } from './create-user-drawer'
import { EditUserDrawer } from './edit-user-drawer'
import { StatusDialog } from './status-dialog'
import { useUserColumns } from './use-user-columns'
import { useUserRemoval } from './use-user-removal'
import { UsersToolbar } from './users-toolbar'
import { globalUsersText } from './users.i18n'

const PER_PAGE = 10
const DEFAULT_SORT = '-created_at'
const DEFAULTS = { search: '', status: '', role: '', sort: DEFAULT_SORT } as const

const isStatus = (value: string): value is UserStatus => (USER_STATUSES as readonly string[]).includes(value)

export function GlobalUsersScreen() {
  const text = useDict(globalUsersText)
  const shell = useDict(adminText)
  const { can, user: me } = useAdminSession()
  const { values, page, setValue, setPage, clear } = useTableParams(DEFAULTS)
  const search = useDebouncedValue(values.search)
  const allowed = can(PERMISSION.viewGlobalUsers)
  const status = isStatus(values.status) ? values.status : ''

  const list = useGlobalUserList(
    { page, perPage: PER_PAGE, search, status, role: values.role, email: '', sort: values.sort },
    allowed,
  )
  const roles = useGlobalRoles(allowed)
  const removal = useUserRemoval({ page, rowsOnPage: list.data?.data.length ?? 0, onPageChange: setPage })

  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<GlobalUser | null>(null)
  const [statusFor, setStatusFor] = useState<GlobalUser | null>(null)
  const canCreate = can(PERMISSION.createGlobalUser)
  const columns = useUserColumns({
    meId: me.id,
    canUpdate: can(PERMISSION.updateGlobalUser),
    canDelete: can(PERMISSION.deleteGlobalUser),
    onEdit: setEditing,
    onChangeStatus: setStatusFor,
    onRemove: removal.ask,
  })

  if (!allowed) return <NoAccess title={text.title} description={shell.guard.noAccess} />

  const isFiltered = values.search !== '' || status !== '' || values.role !== ''
  const roleOptions = (roles.data ?? []).map((role) => ({
    value: role.name,
    label: text.roleNames[role.name] ?? role.name,
  }))

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={text.title}
        description={text.description}
        actions={
          canCreate ? (
            <Button variant="primary" onClick={() => setCreating(true)}>
              <Icon name="plus" />
              {text.newUser}
            </Button>
          ) : null
        }
      />

      <UsersToolbar
        values={values}
        status={status}
        roleOptions={roleOptions}
        canClear={isFiltered || values.sort !== DEFAULT_SORT}
        onChange={setValue}
        onClear={clear}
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
                title={isFiltered ? text.noResultsTitle : text.emptyTitle}
                description={isFiltered ? text.noResultsBody : text.emptyBody}
              />
            }
          />
          {list.data ? (
            <Pagination meta={list.data.meta} onPageChange={setPage} labels={paginationLabels(shell.common)} />
          ) : null}
        </>
      )}

      {canCreate ? <CreateUserDrawer open={creating} onClose={() => setCreating(false)} /> : null}
      {/* Keyed by user: picking a different row remounts with their values. */}
      {editing ? <EditUserDrawer key={editing.id} user={editing} onClose={() => setEditing(null)} /> : null}
      {statusFor ? <StatusDialog key={statusFor.id} user={statusFor} onClose={() => setStatusFor(null)} /> : null}

      <ConfirmDialog
        open={removal.removing !== null}
        onClose={removal.cancel}
        onConfirm={removal.confirm}
        loading={removal.isPending}
        destructive
        title={text.deleteTitle}
        consequence={text.deleteConsequence}
        confirmLabel={text.delete}
        cancelLabel={shell.common.cancel}
      />
    </div>
  )
}
