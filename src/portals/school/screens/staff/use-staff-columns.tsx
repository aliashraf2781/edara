import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import type { Column } from '~/ui/data-table'
import { Icon } from '~/ui/icon'
import { Stamp } from '~/ui/stamp'
import type { SchoolRole } from '~/portals/school/api/roles'
import type { SchoolUser } from '~/portals/school/api/types'
import { schoolText } from '~/portals/school/school.i18n'
import { staffText } from './staff.i18n'

interface StaffColumnsInput {
  meId: string
  onEdit: (staff: SchoolUser) => void
  onEditRoles: (staff: SchoolUser) => void
  onRemove: (staff: SchoolUser) => void
}

export function useStaffColumns({ meId, onEdit, onEditRoles, onRemove }: StaffColumnsInput): readonly Column<SchoolUser>[] {
  const text = useDict(staffText)
  const shell = useDict(schoolText)

  return [
    { key: 'name', header: text.columns.name, cell: (row) => row.name },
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
              {shell.roles[role as SchoolRole] ?? role}
            </Stamp>
          ))}
        </span>
      ),
    },
    {
      key: 'status',
      header: text.columns.status,
      cell: (row) => (
        <Stamp tone={row.status === 'active' ? 'success' : 'attention'}>{text.statuses[row.status]}</Stamp>
      ),
    },
    {
      key: 'actions',
      header: shell.common.edit,
      headClassName: 'sr-only',
      cell: (row) => {
        const isSelf = row.id === meId
        return (
          <div className="flex items-center justify-end gap-1">
            <Button variant="ghost" onClick={() => onEdit(row)}>
              <Icon name="pencil" className="size-4" />
              {shell.common.edit}
            </Button>
            <Button variant="ghost" onClick={() => onEditRoles(row)}>
              {text.editRoles}
            </Button>
            {/* Deleting yourself returns a 422, so the button is disabled with
                the reason rather than letting the request fail. */}
            <Button
              variant="ghost"
              destructive
              disabled={isSelf}
              title={isSelf ? text.cannotDeleteSelf : undefined}
              onClick={() => onRemove(row)}
            >
              <Icon name="trash" className="size-4" />
            </Button>
          </div>
        )
      },
    },
  ]
}
