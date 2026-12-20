import { useDict } from '~/lib/i18n/use-dict'
import { ConfirmDialog } from '~/ui/dialog'
import { useToast } from '~/ui/toast'
import { useDeleteStudent } from '~/portals/school/api/students'
import type { Student } from '~/portals/school/api/types'
import { schoolText } from '~/portals/school/school.i18n'
import { fullName } from './student-name'
import { studentsText } from './students.i18n'

interface DeleteStudentDialogProps {
  student: Student | null
  onClose: () => void
}

export function DeleteStudentDialog({ student, onClose }: DeleteStudentDialogProps) {
  const text = useDict(studentsText)
  const shell = useDict(schoolText)
  const { notify, notifyError } = useToast()
  const deleteStudent = useDeleteStudent()

  const confirm = async () => {
    if (!student) return
    try {
      await deleteStudent.mutateAsync(student.id)
      notify('success', text.deleted)
      onClose()
    } catch (error) {
      notifyError(error, shell.error.title)
    }
  }

  return (
    <ConfirmDialog
      open={student !== null}
      onClose={onClose}
      onConfirm={confirm}
      loading={deleteStudent.isPending}
      destructive
      title={text.deleteTitle}
      consequence={student ? text.deleteConsequence(fullName(student)) : ''}
      confirmLabel={shell.common.delete}
      cancelLabel={shell.common.cancel}
    />
  )
}
