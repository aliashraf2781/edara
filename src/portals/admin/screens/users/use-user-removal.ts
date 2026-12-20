import { useState } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { useToast } from '~/ui/toast'
import { adminText } from '~/portals/admin/admin.i18n'
import type { GlobalUser } from '~/portals/admin/api/types'
import { useDeleteGlobalUser } from '~/portals/admin/api/users'
import { globalUsersText } from './users.i18n'

interface UserRemovalInput {
  page: number
  rowsOnPage: number
  onPageChange: (page: number) => void
}

/** The user waiting for delete confirmation, and the delete itself. */
export function useUserRemoval({ page, rowsOnPage, onPageChange }: UserRemovalInput) {
  const text = useDict(globalUsersText)
  const shell = useDict(adminText)
  const { notify, notifyError } = useToast()
  const deleteUser = useDeleteGlobalUser()
  const [removing, setRemoving] = useState<GlobalUser | null>(null)

  const confirm = async () => {
    if (!removing) return
    try {
      await deleteUser.mutateAsync(removing.id)
      notify('success', text.deleted)
      // Removing the last row of the last page would strand the user on an empty page.
      if (rowsOnPage === 1 && page > 1) onPageChange(page - 1)
    } catch (error) {
      notifyError(error, shell.error.title)
    }
    setRemoving(null)
  }

  return { removing, ask: setRemoving, cancel: () => setRemoving(null), confirm, isPending: deleteUser.isPending }
}
