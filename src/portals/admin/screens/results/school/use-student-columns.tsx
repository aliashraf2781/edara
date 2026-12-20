import { useDict } from '~/lib/i18n/use-dict'
import type { SchoolStudentRow } from '~/portals/admin/api/school-data-types'
import { Button } from '~/ui/button'
import type { Column } from '~/ui/data-table'
import { resultsText } from '../results.i18n'

/** With `onView`, the table also gets the seat number and a per-row view button. */
export function useStudentColumns(onView?: (row: SchoolStudentRow) => void): readonly Column<SchoolStudentRow>[] {
  const text = useDict(resultsText).school
  const head = text.studentColumns

  const name: Column<SchoolStudentRow> = { key: 'name', header: head.name, cell: (row) => row.name }
  const code: Column<SchoolStudentRow> = {
    key: 'code',
    header: head.code,
    cell: (row) => (
      <span className="font-mono text-small" dir="ltr">
        {row.student_code}
      </span>
    ),
  }
  const grade: Column<SchoolStudentRow> = { key: 'grade', header: head.grade, cell: (row) => row.grade_name }
  const classroom: Column<SchoolStudentRow> = {
    key: 'classroom',
    header: head.classroom,
    cell: (row) => row.classroom_name,
  }
  if (!onView) return [name, code, grade, classroom]

  const seat: Column<SchoolStudentRow> = { key: 'seat', header: head.seat, numeric: true, cell: (row) => row.seat_no }
  const actions: Column<SchoolStudentRow> = {
    key: 'actions',
    header: head.actions,
    cell: (row) => (
      <div className="flex justify-end" onClick={(event) => event.stopPropagation()}>
        <Button variant="ghost" onClick={() => onView(row)}>
          {text.view}
        </Button>
      </div>
    ),
  }
  return [name, code, seat, grade, classroom, actions]
}
