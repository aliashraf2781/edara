import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import type { Column } from '~/ui/data-table'
import { Icon } from '~/ui/icon'
import type { Student } from '~/portals/school/api/types'
import { useSchoolSession } from '~/portals/school/auth/session-context'
import { schoolText } from '~/portals/school/school.i18n'
import { fullName } from './student-name'
import { studentsText } from './students.i18n'

interface StudentColumnsInput {
  onEdit: (student: Student) => void
  onRemove: (student: Student) => void
}

export function useStudentColumns({ onEdit, onRemove }: StudentColumnsInput): readonly Column<Student>[] {
  const text = useDict(studentsText)
  const shell = useDict(schoolText)
  const { can } = useSchoolSession()
  const head = text.columns

  return [
    { key: 'code', header: head.code, cell: (row) => <span className="font-mono">{row.student_code}</span> },
    { key: 'name', header: head.name, cell: (row) => fullName(row) },
    { key: 'national', header: head.nationalId, numeric: true, cell: (row) => row.national_id ?? shell.common.none },
    { key: 'gender', header: head.gender, cell: (row) => text.genders[row.gender] },
    {
      key: 'guardian',
      header: head.guardian,
      cell: (row) => (
        <span className="flex flex-col">
          <span>{row.guardian_name ?? shell.common.none}</span>
          {row.guardian_phone ? (
            <span className="font-mono text-small text-muted" dir="ltr">
              {row.guardian_phone}
            </span>
          ) : null}
        </span>
      ),
    },
    {
      key: 'actions',
      header: shell.common.edit,
      headClassName: 'sr-only',
      cell: (row) => (
        <div className="flex items-center justify-end gap-1" onClick={(event) => event.stopPropagation()}>
          <Button variant="ghost" onClick={() => onEdit(row)}>
            <Icon name="pencil" className="size-4" />
            {shell.common.edit}
          </Button>
          {/* Deleting a student is admin-only. */}
          {can.canDeleteStudent ? (
            <Button variant="ghost" destructive onClick={() => onRemove(row)}>
              <Icon name="trash" className="size-4" />
            </Button>
          ) : null}
        </div>
      ),
    },
  ]
}
