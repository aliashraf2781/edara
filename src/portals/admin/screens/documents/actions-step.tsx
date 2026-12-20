import { useNavigate } from 'react-router'
import { useDict } from '~/lib/i18n/use-dict'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { useAdminReference } from '~/portals/admin/api/insights'
import type { SchoolStudentRow } from '~/portals/admin/api/school-data-types'
import { canIssueInternational, extractPath } from '../results/extract-kind'
import { resolveGradeLevel } from '../results/grade-name'
import { ActionTile } from './action-tile'
import { documentsText } from './documents.i18n'

interface ActionsStepProps {
  schoolCode: string
  student: SchoolStudentRow
}

export function ActionsStep({ schoolCode, student }: ActionsStepProps) {
  const text = useDict(documentsText).actions
  const navigate = useNavigate()
  const reference = useAdminReference(schoolCode)
  const refGrade = reference.data?.grades.find((row) => row.id === student.grade_id)
  const gradeLevel = resolveGradeLevel({
    gradeLevel: student.grade_level,
    referenceLevel: refGrade?.level,
    gradeName: student.grade_name,
    referenceName: refGrade?.name,
  })

  return (
    <Card>
      <CardHeader title={text.title} />
      <CardBody>
        <div className="grid gap-4 sm:grid-cols-2">
          <ActionTile
            icon="sheet"
            title={text.resultExtract}
            hint={text.resultExtractHint}
            onClick={() => navigate(extractPath(schoolCode, student.id))}
          />
          {canIssueInternational(gradeLevel) ? (
            <ActionTile
              icon="sheet"
              title={text.internationalExtract}
              hint={text.internationalExtractHint}
              onClick={() => navigate(extractPath(schoolCode, student.id, 'international'))}
            />
          ) : null}
          <ActionTile
            icon="ledger"
            title={text.enrollmentStatement}
            hint={text.enrollmentStatementHint}
            onClick={() => navigate(`/admin/schools/${schoolCode}/students/${student.id}/enrollment-statement`)}
          />
        </div>
      </CardBody>
    </Card>
  )
}
