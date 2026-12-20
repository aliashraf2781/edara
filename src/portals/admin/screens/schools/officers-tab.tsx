import { useState } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { DataTable } from '~/ui/data-table'
import { EmptyState } from '~/ui/empty-state'
import { PERMISSION } from '~/portals/admin/api/permissions'
import type { Tenant, TenantAdmin } from '~/portals/admin/api/types'
import { useAdminSession } from '~/portals/admin/auth/session-context'
import { AddOfficerCard } from './add-officer-card'
import { RemoveOfficerDialog } from './remove-officer-dialog'
import { schoolFormText } from './school-detail.i18n'
import { useOfficerColumns } from './use-officer-columns'

export function OfficersTab({ tenant }: { tenant: Tenant }) {
  const text = useDict(schoolFormText).officers
  const editable = useAdminSession().can(PERMISSION.assignTenantAdmin)
  const [removing, setRemoving] = useState<TenantAdmin | null>(null)
  const columns = useOfficerColumns({ editable, onRemove: setRemoving })

  return (
    <div className="flex flex-col gap-6">
      <DataTable
        caption={text.title}
        columns={columns}
        rows={tenant.admins}
        rowKey={(row) => row.id}
        empty={<EmptyState title={text.empty} description={text.emptyBody} />}
      />

      {editable ? <AddOfficerCard tenant={tenant} /> : null}

      <RemoveOfficerDialog tenantCode={tenant.code} officer={removing} onClose={() => setRemoving(null)} />
    </div>
  )
}
