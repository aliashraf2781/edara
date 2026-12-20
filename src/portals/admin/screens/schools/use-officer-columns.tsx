import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import type { Column } from '~/ui/data-table'
import { Icon } from '~/ui/icon'
import { adminText } from '~/portals/admin/admin.i18n'
import type { TenantAdmin } from '~/portals/admin/api/types'
import { schoolFormText } from './school-detail.i18n'

interface OfficerColumnsInput {
  editable: boolean
  onRemove: (officer: TenantAdmin) => void
}

export function useOfficerColumns({ editable, onRemove }: OfficerColumnsInput): readonly Column<TenantAdmin>[] {
  const text = useDict(schoolFormText).officers
  const shell = useDict(adminText)

  return [
    { key: 'name', header: text.columnName, cell: (row) => row.name },
    {
      key: 'email',
      header: text.columnEmail,
      cell: (row) => (
        <span className="font-mono" dir="ltr">
          {row.email}
        </span>
      ),
    },
    { key: 'relationship', header: text.columnRelationship, cell: (row) => text.roles[row.relationship] },
    { key: 'primary', header: text.columnPrimary, cell: (row) => (row.isPrimary ? text.yes : text.no) },
    {
      key: 'actions',
      header: shell.common.close,
      headClassName: 'sr-only',
      cell: (row) =>
        editable ? (
          <div className="flex justify-end">
            <Button variant="ghost" destructive onClick={() => onRemove(row)}>
              <Icon name="trash" className="size-4" />
              {text.remove}
            </Button>
          </div>
        ) : null,
    },
  ]
}
