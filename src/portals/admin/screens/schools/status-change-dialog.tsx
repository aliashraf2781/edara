import { useDict } from '~/lib/i18n/use-dict'
import { ConfirmDialog } from '~/ui/dialog'
import { useToast } from '~/ui/toast'
import { adminText } from '~/portals/admin/admin.i18n'
import { useTenantStatusChange } from '~/portals/admin/api/tenant-actions'
import { schoolsText } from './schools.i18n'

export type PendingStatusChange = { code: string; action: 'activate' | 'deactivate' }

interface StatusChangeDialogProps {
  pending: PendingStatusChange | null
  onClose: () => void
}

export function StatusChangeDialog({ pending, onClose }: StatusChangeDialogProps) {
  const text = useDict(schoolsText)
  const shell = useDict(adminText)
  const { notify, notifyError } = useToast()
  const statusChange = useTenantStatusChange(pending?.code ?? '')
  const isDeactivating = pending?.action === 'deactivate'

  const confirm = async () => {
    if (!pending) return
    try {
      await statusChange.mutateAsync(pending.action)
      notify('success', text.statusChanged)
      onClose()
    } catch (error) {
      notifyError(error, shell.error.title)
    }
  }

  return (
    <ConfirmDialog
      open={pending !== null}
      onClose={onClose}
      onConfirm={confirm}
      loading={statusChange.isPending}
      destructive={isDeactivating}
      title={isDeactivating ? text.deactivateTitle : text.activateTitle}
      consequence={isDeactivating ? text.deactivateConsequence : text.activateConsequence}
      confirmLabel={isDeactivating ? text.deactivate : text.activate}
      cancelLabel={shell.common.cancel}
    />
  )
}
