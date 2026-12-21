import { useNavigate, useParams } from 'react-router'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Icon } from '~/ui/icon'
import { useAdminReference } from '~/portals/admin/api/insights'
import { useSchoolStudent } from '~/portals/admin/api/school-students'
import { RequireAdmin } from '~/portals/admin/layout/require-admin'
import { PrintError } from '../print/print-error'
import { PrintLoading } from '../print/print-loading'
import { usePrintEdits } from '../print/use-print-edits'
import { StudentSwitcher } from '../print/student-switcher'
import { printPage } from '../print-page'
import { statementText } from './enrollment-statement.i18n'
import type { StatementDetails } from './statement-details'
import { StatementDetailsDialog } from './statement-details-dialog'
import { fromRecords } from './statement-from-records'
import { StatementSheet } from './statement-sheet'
import { STATEMENT_CSS } from './statement-styles'

export function EnrollmentStatementScreen() {
  return (
    <RequireAdmin>
      <Statement />
    </RequireAdmin>
  )
}

function Statement() {
  const text = useDict(statementText)
  const navigate = useNavigate()
  const { code = '', id = '' } = useParams()
  const reference = useAdminReference(code)
  const detail = useSchoolStudent(code, id)
  // `edits.edits` is null until the officer edits — the form then follows the records as they load.
  const edits = usePrintEdits<StatementDetails>()

  if (detail.isPending || reference.isPending) return <PrintLoading label={text.loading} />
  if (detail.isError) return <PrintError error={detail.error} onRetry={() => void detail.refetch()} />

  const details = edits.edits ?? fromRecords(detail.data, reference.data)

  // Reached from the results modal or the Documents hub, so go back to
  // whichever it was; a directly opened link falls back to the student page.
  const goBack = () => {
    const index = (window.history.state as { idx?: number } | null)?.idx ?? 0
    if (index > 0) navigate(-1)
    else navigate(`/admin/schools/${code}/students/${id}`)
  }

  return (
    <div className="statement-screen">
      <style>{STATEMENT_CSS}</style>

      <div className="statement-chrome flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-6 py-4">
        <Button onClick={goBack}>
          <Icon name="chevronStart" directional />
          {text.back}
        </Button>

        <div className="flex flex-wrap items-center gap-2">
          <StudentSwitcher
            schoolCode={code}
            onPick={(student) => navigate(`/admin/schools/${code}/students/${student.id}/enrollment-statement`)}
          />
          <Button onClick={edits.open}>
            <Icon name="pencil" />
            {text.fill}
          </Button>
          <Button variant="primary" onClick={printPage}>
            <Icon name="download" />
            {text.print}
          </Button>
        </div>
      </div>

      {edits.isAsking ? (
        <StatementDetailsDialog
          initial={details}
          onClose={edits.close}
          onReset={() => edits.apply(null)}
          onApply={edits.apply}
          onPrint={edits.applyAndPrint}
        />
      ) : null}

      <StatementSheet details={details} />
    </div>
  )
}
