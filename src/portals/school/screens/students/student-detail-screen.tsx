import { useState } from 'react'
import { useParams, useSearchParams } from 'react-router'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { ErrorState } from '~/ui/error-state'
import { Icon } from '~/ui/icon'
import { LoadingBlock } from '~/ui/loading-block'
import { PageHeader } from '~/ui/page-header'
import { useEnrollments } from '~/portals/school/api/student-enrollments'
import { useStudent, useStudentTermResults } from '~/portals/school/api/students'
import { schoolText } from '~/portals/school/school.i18n'
import { EnrollmentsSection } from './enrollments-section'
import { StudentDrawer } from './student-drawer'
import { fullName } from './student-name'
import { StudentProfileCard } from './student-profile-card'
import { StudentReportSection } from './student-report-section'

export function StudentDetailScreen() {
  const shell = useDict(schoolText)
  const id = useParams().id ?? ''
  // The student, their enrollments and the report card are independent, so
  // all three requests start together instead of one after another.
  const student = useStudent(id)
  const enrollments = useEnrollments(id)
  const [editing, setEditing] = useState(false)
  // Carried from the results screen when arriving via a student's name link.
  const [searchParams] = useSearchParams()
  const [reportTermId, setReportTermId] = useState(searchParams.get('term') ?? '')
  const report = useStudentTermResults(id, reportTermId)

  if (student.isPending) return <LoadingBlock label={shell.guard.loading} />
  if (student.isError) {
    return <ErrorState error={student.error} onRetry={() => void student.refetch()} labels={shell.error} />
  }

  const record = student.data
  // The detail response embeds enrollments; the dedicated list is the fallback.
  const enrollmentRows = enrollments.data ?? record.enrollments ?? []

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={fullName(record)}
        meta={
          <span className="font-mono text-small text-muted" dir="ltr">
            {record.student_code}
          </span>
        }
        actions={
          <Button onClick={() => setEditing(true)}>
            <Icon name="pencil" />
            {shell.common.edit}
          </Button>
        }
      />

      <StudentProfileCard student={record} />
      <EnrollmentsSection studentId={id} rows={enrollmentRows} isLoading={enrollments.isLoading} />
      <StudentReportSection termId={reportTermId} onTermChange={setReportTermId} report={report} />

      <StudentDrawer open={editing} student={record} onClose={() => setEditing(false)} />
    </div>
  )
}
