import { useNavigate } from 'react-router'
import { useDict } from '~/lib/i18n/use-dict'
import { adminText } from '~/portals/admin/admin.i18n'
import { useAdminReference } from '~/portals/admin/api/insights'
import { useSchoolStudent } from '~/portals/admin/api/school-students'
import { Button } from '~/ui/button'
import { ErrorState } from '~/ui/error-state'
import { Icon } from '~/ui/icon'
import { Modal } from '~/ui/modal'
import { LoadingBlock } from '~/ui/loading-block'
import { canIssueInternational, extractPath } from '../extract-kind'
import { resolveGradeLevel } from '../grade-name'
import { ReportCardTable } from '../report-card-table'
import { resultsText } from '../results.i18n'

export type PreviewedStudent = { id: string; name: string }

interface StudentPreviewModalProps {
  code: string
  student: PreviewedStudent | null
  termId: string
  onClose: () => void
}

export function StudentPreviewModal({ code, student, termId, onClose }: StudentPreviewModalProps) {
  const text = useDict(resultsText)
  const shell = useDict(adminText)
  const navigate = useNavigate()
  const detail = useSchoolStudent(code, student?.id ?? '', student !== null)
  const reference = useAdminReference(student !== null ? code : '')
  const term = detail.data?.terms.find((row) => row.term_id === termId)
  const refGrade = reference.data?.grades.find((row) => row.id === detail.data?.student.grade_id)
  const canIssueIntl = canIssueInternational(
    detail.data
      ? resolveGradeLevel({
          gradeLevel: detail.data.grade_level,
          referenceLevel: refGrade?.level,
          gradeName: detail.data.grade_name,
          referenceName: refGrade?.name,
        })
      : undefined,
  )

  const renderBody = () => {
    if (termId === '') return <p className="text-small text-muted">{text.reportCard.pickTermPrompt}</p>
    if (detail.isError) {
      return <ErrorState error={detail.error} onRetry={() => void detail.refetch()} labels={shell.error} />
    }
    if (detail.isPending) {
      return (
        <LoadingBlock label={shell.guard.loading} />
      )
    }
    return <ReportCardTable subjects={term?.subjects ?? []} />
  }

  return (
    <Modal
      open={student !== null}
      onClose={onClose}
      title={student?.name ?? ''}
      description={text.reportCard.title}
      closeLabel={shell.common.close}
    >
      {student ? (
        <div className="flex flex-wrap justify-end gap-2">
          <Button onClick={() => navigate(`/admin/schools/${code}/students/${student.id}`)}>{text.school.view}</Button>
          <Button onClick={() => navigate(`/admin/schools/${code}/students/${student.id}/enrollment-statement`)}>
            <Icon name="ledger" />
            {text.student.enrollmentStatement}
          </Button>
          {canIssueIntl ? (
            <Button onClick={() => navigate(extractPath(code, student.id, 'international'))}>
              <Icon name="sheet" />
              {text.student.printInternational}
            </Button>
          ) : null}
          <Button variant="primary" onClick={() => navigate(extractPath(code, student.id))}>
            <Icon name="sheet" />
            {text.student.print}
          </Button>
        </div>
      ) : null}
      {renderBody()}
    </Modal>
  )
}
