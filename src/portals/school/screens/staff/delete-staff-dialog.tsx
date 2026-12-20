import { useDict } from '~/lib/i18n/use-dict'
import { ConfirmDialog } from '~/ui/dialog'
import { useToast } from '~/ui/toast'
import { useDeleteStaff } from '~/portals/school/api/staff'
import type { SchoolUser } from '~/portals/school/api/types'
import { schoolText } from '~/portals/school/school.i18n'
import { staffText } from './staff.i18n'

interface DeleteStaffDialogProps {
  staff: SchoolUser | null
  onClose: () => void
}

export function DeleteStaffDialog({ staff, onClose }: DeleteStaffDialogProps) {
  const text = useDict(staffText)
  const shell = useDict(schoolText)
  const { notify, notifyError } = useToast()
  const deleteStaff = useDeleteStaff()

  const confirm = async () => {
    if (!staff) return
    try {
      await deleteStaff.mutateAsync(staff.id)
      notify('success', text.deleted)
      onClose()
    } catch (error) {
      notifyError(error, shell.error.title)
    }
  }

  return (
    <ConfirmDialog
      open={staff !== null}
      onClose={onClose}
      onConfirm={confirm}
      loading={deleteStaff.isPending}
      destructive
      title={text.deleteTitle}
      consequence={staff ? text.deleteConsequence(staff.name) : ''}
      confirmLabel={shell.common.delete}
      cancelLabel={shell.common.cancel}
    />
  )
}
