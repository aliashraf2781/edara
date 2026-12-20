import { useState } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { useDeleteImport } from '~/portals/school/api/imports'
import type { ImportReport } from '~/portals/school/api/import-types'
import { schoolText } from '~/portals/school/school.i18n'
import { useToast } from '~/ui/toast'
import { importsText } from './imports.i18n'

/** The uploaded file waiting for the operator to confirm its deletion. */
export function useImportDeletion(onRemoved: (id: string) => void) {
  const text = useDict(importsText)
  const shell = useDict(schoolText)
  const { notify, notifyError } = useToast()
  const deleteImport = useDeleteImport()
  const [deleting, setDeleting] = useState<ImportReport | null>(null)

  const confirm = async () => {
    if (!deleting) return
    const id = String(deleting.id)
    try {
      const removed = await deleteImport.mutateAsync(id)
      onRemoved(id)
      notify('success', text.deleted(removed.removedStudents, removed.removedResults))
      setDeleting(null)
    } catch (error) {
      notifyError(error, shell.error.title)
    }
  }

  return { deleting, ask: setDeleting, cancel: () => setDeleting(null), confirm, isPending: deleteImport.isPending }
}
