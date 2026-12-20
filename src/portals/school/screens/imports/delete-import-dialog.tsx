import { useDict } from '~/lib/i18n/use-dict'
import { schoolText } from '~/portals/school/school.i18n'
import { Button } from '~/ui/button'
import { Dialog } from '~/ui/dialog'
import { importsText } from './imports.i18n'
import type { useImportDeletion } from './use-delete-import'

interface DeleteImportDialogProps {
  deletion: ReturnType<typeof useImportDeletion>
}

export function DeleteImportDialog({ deletion }: DeleteImportDialogProps) {
  const text = useDict(importsText)
  const shell = useDict(schoolText)
  const { deleting, cancel, confirm, isPending } = deletion

  return (
    <Dialog
      open={deleting !== null}
      onClose={cancel}
      title={text.deleteTitle}
      busy={isPending}
      footer={
        <>
          <Button onClick={cancel} disabled={isPending}>
            {shell.common.cancel}
          </Button>
          <Button variant="primary" destructive loading={isPending} onClick={() => void confirm()}>
            {text.deleteConfirm}
          </Button>
        </>
      }
    >
      <p dir="auto" className="font-medium text-ink">
        {deleting?.file_name}
      </p>
      <p>{text.deleteBody}</p>
      <p className="text-small">{text.deleteKeeps}</p>
    </Dialog>
  )
}
