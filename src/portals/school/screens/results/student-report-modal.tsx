import { useDict } from '~/lib/i18n/use-dict'
import { ErrorState } from '~/ui/error-state'
import { LoadingBlock } from '~/ui/loading-block'
import { Modal } from '~/ui/modal'
import { useStudentTermResults } from '~/portals/school/api/students'
import type { Student, StudentTermSubject } from '~/portals/school/api/types'
import { schoolText } from '~/portals/school/school.i18n'
import { ReportCardTable } from '../students/report-card-table'
import { fullName } from '../students/student-name'
import { resultsText } from './results.i18n'

interface StudentReportModalProps {
  student: Student | null
  termId: string
  onClose: () => void
  onEditSubject: (subject: StudentTermSubject) => void
}

/** One student's report card for the picked term, shown over the list. */
export function StudentReportModal({ student, termId, onClose, onEditSubject }: StudentReportModalProps) {
  const text = useDict(resultsText)
  const shell = useDict(schoolText)
  const report = useStudentTermResults(student?.id ?? '', termId)
  const canEdit = Boolean(student?.current_enrollment?.id)

  const renderBody = () => {
    if (termId === '') return <p className="text-small text-muted">{text.pickTermPrompt}</p>
    if (report.isError) {
      return <ErrorState error={report.error} onRetry={() => void report.refetch()} labels={shell.error} />
    }
    if (report.isPending) return <LoadingBlock label={shell.guard.loading} />
    return <ReportCardTable subjects={report.data.subjects} onEditSubject={canEdit ? onEditSubject : undefined} />
  }

  return (
    <Modal
      open={student !== null}
      onClose={onClose}
      title={student ? fullName(student) : ''}
      description={text.reportCardTitle}
      closeLabel={shell.common.close}
    >
      {renderBody()}
    </Modal>
  )
}
