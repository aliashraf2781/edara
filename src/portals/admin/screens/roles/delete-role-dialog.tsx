import { useDict } from '~/lib/i18n/use-dict'
import { ConfirmDialog } from '~/ui/dialog'
import { useToast } from '~/ui/toast'
import { adminText } from '~/portals/admin/admin.i18n'
import { useDeleteRole } from '~/portals/admin/api/roles'
import type { Role } from '~/portals/admin/api/types'
import { rolesText } from './roles.i18n'

interface DeleteRoleDialogProps {
  role: Role | null
  onClose: () => void
}

export function DeleteRoleDialog({ role, onClose }: DeleteRoleDialogProps) {
  const text = useDict(rolesText)
  const shell = useDict(adminText)
  const { notify, notifyError } = useToast()
  const deleteRole = useDeleteRole()

  const confirm = async () => {
    if (!role) return
    try {
      await deleteRole.mutateAsync(role.id)
      notify('success', text.deleted)
    } catch (error) {
      notifyError(error, shell.error.title)
    } finally {
      onClose()
    }
  }

  return (
    <ConfirmDialog
      open={role !== null}
      onClose={onClose}
      onConfirm={confirm}
      loading={deleteRole.isPending}
      destructive
      title={text.deleteTitle}
      consequence={role ? text.deleteConsequence(role.name) : ''}
      confirmLabel={text.delete}
      cancelLabel={shell.common.cancel}
    />
  )
}
