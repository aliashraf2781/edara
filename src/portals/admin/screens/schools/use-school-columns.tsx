import { formatDate } from '~/lib/format'
import { useLocale } from '~/lib/i18n/locale-context'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import type { Column } from '~/ui/data-table'
import { PERMISSION } from '~/portals/admin/api/permissions'
import type { TenantSummary } from '~/portals/admin/api/types'
import { useAdminSession } from '~/portals/admin/auth/session-context'
import type { PendingStatusChange } from './status-change-dialog'
import { schoolsText } from './schools.i18n'
import { ProvisioningStamp, TenantStatusStamp } from './tenant-stamps'

interface SchoolColumnsInput {
  onOpen: (school: TenantSummary) => void
  onChangeStatus: (change: PendingStatusChange) => void
}

export function useSchoolColumns({ onOpen, onChangeStatus }: SchoolColumnsInput): readonly Column<TenantSummary>[] {
  const text = useDict(schoolsText)
  const { locale } = useLocale()
  const { can } = useAdminSession()
  const head = text.columns

  return [
    { key: 'code', header: head.code, cell: (row) => <span className="font-mono">{row.code}</span> },
    { key: 'name', header: head.name, cell: (row) => row.name },
    {
      key: 'status',
      header: head.status,
      cell: (row) => <TenantStatusStamp status={row.status} label={text.status[row.status]} />,
    },
    {
      key: 'provisioning',
      header: head.provisioning,
      cell: (row) => (
        <ProvisioningStamp status={row.provisioningStatus} label={text.provisioning[row.provisioningStatus]} />
      ),
    },
    {
      key: 'loginEmail',
      header: head.loginEmail,
      cell: (row) => (
        <span className="font-mono" dir="ltr">
          {row.loginEmail ?? '—'}
        </span>
      ),
    },
    { key: 'created', header: head.created, numeric: true, cell: (row) => formatDate(row.createdAt, locale) },
    {
      key: 'actions',
      header: head.actions,
      // The row itself opens the detail page, so actions stop the bubble.
      cell: (row) => {
        const isActive = row.status === 'active'
        return (
          <div className="flex items-center justify-end gap-1" onClick={(event) => event.stopPropagation()}>
            {can(PERMISSION.changeTenantStatus) ? (
              <Button
                variant="ghost"
                onClick={() => onChangeStatus({ code: row.code, action: isActive ? 'deactivate' : 'activate' })}
              >
                {isActive ? text.deactivate : text.activate}
              </Button>
            ) : null}
            <Button variant="ghost" onClick={() => onOpen(row)}>
              {text.view}
            </Button>
          </div>
        )
      },
    },
  ]
}
