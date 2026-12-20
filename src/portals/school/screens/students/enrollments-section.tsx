import { useState } from 'react'
import { formatDate } from '~/lib/format'
import { useLocale } from '~/lib/i18n/locale-context'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { DataTable, type Column } from '~/ui/data-table'
import { EmptyState } from '~/ui/empty-state'
import { Icon } from '~/ui/icon'
import type { Enrollment } from '~/portals/school/api/types'
import { useClassroomOptions, useGradeOptions, useYearOptions } from '~/portals/school/api/use-options'
import { schoolText } from '~/portals/school/school.i18n'
import { EnrollDrawer } from './enroll-drawer'
import { studentsText } from './students.i18n'

const labelFor = (options: readonly { value: string; label: string }[], id: string) =>
  options.find((option) => option.value === id)?.label ?? id

interface EnrollmentsSectionProps {
  studentId: string
  /** Fetched by the screen, so it starts together with the student request. */
  rows: readonly Enrollment[]
  isLoading: boolean
}

/** A student's grade and classroom history, and the way to enroll them somewhere new. */
export function EnrollmentsSection({ studentId, rows, isLoading }: EnrollmentsSectionProps) {
  const text = useDict(studentsText).enrollments
  const shell = useDict(schoolText)
  const { locale } = useLocale()
  const years = useYearOptions()
  const grades = useGradeOptions()
  const classrooms = useClassroomOptions({})
  const [enrolling, setEnrolling] = useState(false)

  const columns: readonly Column<Enrollment>[] = [
    { key: 'year', header: text.year, cell: (row) => labelFor(years, row.academic_year_id) },
    { key: 'grade', header: text.grade, cell: (row) => labelFor(grades, row.grade_id) },
    { key: 'classroom', header: text.classroom, cell: (row) => labelFor(classrooms, row.classroom_id) },
    {
      key: 'enrolled',
      header: text.enrolledOn,
      numeric: true,
      cell: (row) => (row.enrolled_on ? formatDate(row.enrolled_on, locale) : shell.common.none),
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-h1 font-semibold text-ink">{text.title}</h2>
          <p className="text-small text-muted">{text.description}</p>
        </div>
        <Button variant="primary" onClick={() => setEnrolling(true)}>
          <Icon name="plus" />
          {text.enroll}
        </Button>
      </div>

      <DataTable
        caption={text.title}
        columns={columns}
        rows={rows}
        rowKey={(row) => row.id}
        isLoading={isLoading}
        empty={
          <EmptyState
            title={text.empty}
            description={text.emptyBody}
            action={
              <Button variant="primary" onClick={() => setEnrolling(true)}>
                {text.enroll}
              </Button>
            }
          />
        }
      />

      <EnrollDrawer studentId={studentId} open={enrolling} onClose={() => setEnrolling(false)} />
    </div>
  )
}
