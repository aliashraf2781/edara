import { useNavigate, useParams } from 'react-router'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { Icon } from '~/ui/icon'
import { NoAccess } from '~/ui/no-access'
import { PageHeader } from '~/ui/page-header'
import { LoadingBlock } from '~/ui/loading-block'
import { adminText } from '~/portals/admin/admin.i18n'
import { useAdminReference } from '~/portals/admin/api/insights'
import { useSchoolStudent } from '~/portals/admin/api/school-students'
import { PERMISSION } from '~/portals/admin/api/permissions'
import { useAdminSession } from '~/portals/admin/auth/session-context'
import { canIssueInternational, extractPath } from './extract-kind'
import { resolveGradeLevel } from './grade-name'
import { resultsText } from './results.i18n'
import { StudentIdentityCard } from './student/student-identity-card'
import { StudentTermSection } from './student/student-term-section'

export function StudentStatsScreen() {
  const text = useDict(resultsText)
  const shell = useDict(adminText)
  const navigate = useNavigate()
  const { can } = useAdminSession()
  const { code = '', id = '' } = useParams()

  const allowed = can(PERMISSION.viewTenant) || can(PERMISSION.viewTenants)
  const detail = useSchoolStudent(code, id, allowed)
  const reference = useAdminReference(allowed ? code : '')

  if (!allowed) return <NoAccess title={text.student.identity} description={shell.guard.noAccess} />

  if (detail.isPending) {
    return (
      <LoadingBlock label={shell.guard.loading} />
    )
  }

  if (detail.isError) {
    return <ErrorState error={detail.error} onRetry={() => void detail.refetch()} labels={shell.error} />
  }

  const { student, grade_name, grade_level, terms } = detail.data
  const refGrade = reference.data?.grades.find((row) => row.id === student.grade_id)
  const gradeLevel = resolveGradeLevel({
    gradeLevel: grade_level,
    referenceLevel: refGrade?.level,
    gradeName: grade_name,
    referenceName: refGrade?.name,
  })
  const name = [student.first_name, student.father_name, student.family_name]
    .filter((part) => part !== '')
    .join(' ')

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={name}
        description={text.student.description}
        meta={
          <span className="font-mono text-small text-muted" dir="ltr">
            {student.student_code}
          </span>
        }
        actions={
          <>
            <Button onClick={() => navigate(`/admin/schools/${code}/students`)}>{text.school.backToSchool}</Button>
            {canIssueInternational(gradeLevel) ? (
              <Button onClick={() => navigate(extractPath(code, id, 'international'))}>
                <Icon name="sheet" />
                {text.student.printInternational}
              </Button>
            ) : null}
            <Button variant="primary" onClick={() => navigate(extractPath(code, id))}>
              <Icon name="sheet" />
              {text.student.print}
            </Button>
          </>
        }
      />

      <StudentIdentityCard detail={detail.data} />

      {terms.length === 0 ? (
        <EmptyState title={text.student.noTerms} description={text.student.noTermsBody} />
      ) : (
        terms.map((term) => <StudentTermSection key={term.term_id} term={term} studentName={name} />)
      )}
    </div>
  )
}
