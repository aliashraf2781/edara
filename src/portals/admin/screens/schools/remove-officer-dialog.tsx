import { useDict } from '~/lib/i18n/use-dict'
import { ConfirmDialog } from '~/ui/dialog'
import { useToast } from '~/ui/toast'
import { adminText } from '~/portals/admin/admin.i18n'
import { useDetachTenantAdmin } from '~/portals/admin/api/tenant-admins'
import type { TenantAdmin } from '~/portals/admin/api/types'
import { schoolFormText } from './school-detail.i18n'

interface RemoveOfficerDialogProps {
  tenantCode: string
  officer: TenantAdmin | null
  onClose: () => void
}

export function RemoveOfficerDialog({ tenantCode, officer, onClose }: RemoveOfficerDialogProps) {
  const text = useDict(schoolFormText).officers
  const shell = useDict(adminText)
  const { notify, notifyError } = useToast()
  const detach = useDetachTenantAdmin(tenantCode)

  const confirm = async () => {
    if (!officer) return
    try {
      await detach.mutateAsync(officer.id)
      notify('success', text.removed)
    } catch (error) {
      notifyError(error, shell.error.title)
    }
    onClose()
  }

  return (
    <ConfirmDialog
      open={officer !== null}
      onClose={onClose}
      onConfirm={confirm}
      loading={detach.isPending}
      destructive
      title={text.removeTitle}
      consequence={text.removeConsequence}
      confirmLabel={text.remove}
      cancelLabel={shell.common.cancel}
    />
  )
}
