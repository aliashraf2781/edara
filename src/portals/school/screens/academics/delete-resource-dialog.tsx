import { useDict } from '~/lib/i18n/use-dict'
import { ConfirmDialog } from '~/ui/dialog'
import { useToast } from '~/ui/toast'
import { useDeleteAcademic, type AcademicResource } from '~/portals/school/api/academics'
import { schoolText } from '~/portals/school/school.i18n'
import { academicsText } from './academics.i18n'

interface DeleteResourceDialogProps<T> {
  resource: AcademicResource
  row: T | null
  rowKey: (row: T) => string
  rowLabel: (row: T) => string
  onClose: () => void
}

export function DeleteResourceDialog<T>({ resource, row, rowKey, rowLabel, onClose }: DeleteResourceDialogProps<T>) {
  const text = useDict(academicsText)
  const shell = useDict(schoolText)
  const { notify, notifyError } = useToast()
  const remove = useDeleteAcademic(resource)

  const confirm = async () => {
    if (!row) return
    try {
      await remove.mutateAsync(rowKey(row))
      notify('success', text.deleted)
      onClose()
    } catch (error) {
      notifyError(error, shell.error.title)
    }
  }

  return (
    <ConfirmDialog
      open={row !== null}
      onClose={onClose}
      onConfirm={confirm}
      loading={remove.isPending}
      destructive
      title={text.deleteTitle}
      consequence={row ? text.deleteConsequence(rowLabel(row)) : ''}
      confirmLabel={shell.common.delete}
      cancelLabel={shell.common.cancel}
    />
  )
}
