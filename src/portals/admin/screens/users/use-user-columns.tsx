import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import type { Column } from '~/ui/data-table'
import { Icon } from '~/ui/icon'
import { Stamp, type StampTone } from '~/ui/stamp'
import type { GlobalUser, UserStatus } from '~/portals/admin/api/types'
import { globalUsersText } from './users.i18n'

const STATUS_TONE: Record<UserStatus, StampTone> = {
  active: 'success',
  pending: 'attention',
  suspended: 'danger',
  rejected: 'danger',
  banned: 'danger',
}

interface UserColumnsInput {
  meId: string
  canUpdate: boolean
  canDelete: boolean
  onEdit: (user: GlobalUser) => void
  onChangeStatus: (user: GlobalUser) => void
  onRemove: (user: GlobalUser) => void
}

export function useUserColumns(input: UserColumnsInput): readonly Column<GlobalUser>[] {
  const text = useDict(globalUsersText)
  const { meId, canUpdate, canDelete, onEdit, onChangeStatus, onRemove } = input

  return [
    {
      key: 'name',
      header: text.columns.name,
      cell: (row) => (
        <span className="flex flex-wrap items-center gap-2">
          {row.name}
          {row.id === meId ? <Stamp tone="info">{text.you}</Stamp> : null}
        </span>
      ),
    },
    {
      key: 'email',
      header: text.columns.email,
      cell: (row) => (
        <span className="font-mono" dir="ltr">
          {row.email}
        </span>
      ),
    },
    {
      key: 'roles',
      header: text.columns.roles,
      cell: (row) => (
        <span className="flex flex-wrap gap-1">
          {row.roles.map((role) => (
            <Stamp key={role} tone="neutral">
              {text.roleNames[role] ?? role}
            </Stamp>
          ))}
        </span>
      ),
    },
    {
      key: 'status',
      header: text.columns.status,
      cell: (row) => (
        <Stamp tone={STATUS_TONE[row.status] ?? 'neutral'}>{text.statuses[row.status] ?? row.status}</Stamp>
      ),
    },
    {
      key: 'actions',
      header: text.columns.actions,
      // Controls are hidden, not disabled, so nobody clicks into a 403. You
      // cannot suspend or delete yourself from here: the server may refuse it,
      // and locking out your own session is never what was meant.
      cell: (row) => {
        const isSelf = row.id === meId
        return (
          <div className="flex items-center justify-end gap-1">
            {canUpdate ? (
              <Button variant="ghost" onClick={() => onEdit(row)}>
                <Icon name="pencil" className="size-4" />
                {text.edit}
              </Button>
            ) : null}
            {canUpdate && !isSelf ? (
              <Button variant="ghost" onClick={() => onChangeStatus(row)}>
                {text.changeStatus}
              </Button>
            ) : null}
            {canDelete && !isSelf ? (
              <Button variant="ghost" destructive aria-label={`${text.delete}: ${row.name}`} onClick={() => onRemove(row)}>
                <Icon name="trash" className="size-4" />
              </Button>
            ) : null}
          </div>
        )
      },
    },
  ]
}
