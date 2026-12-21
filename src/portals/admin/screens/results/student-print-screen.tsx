import { useNavigate, useParams } from 'react-router'
import { useTableParams } from '~/lib/hooks/use-table-params'
import { useDict } from '~/lib/i18n/use-dict'
import { useAdminReference } from '~/portals/admin/api/insights'
import { useSchoolStudent } from '~/portals/admin/api/school-students'
import { RequireAdmin } from '~/portals/admin/layout/require-admin'
import { PrintError } from '../print/print-error'
import { PrintLoading } from '../print/print-loading'
import { usePrintEdits } from '../print/use-print-edits'
import { EXTRACT_CSS } from './extract-styles'
import { EMPTY_ISSUE_DETAILS, type IssueDetails } from './issue-details'
import { EXTRACT_KIND_PARAM } from './extract-kind'
import { ExtractPage } from './extract/extract-page'
import { selectExtract } from './extract/extract-selection'
import { ExtractToolbar } from './extract/extract-toolbar'
import { IssueDetailsDialog } from './issue-details-dialog'
import { resultsText } from './results.i18n'

const PARAMS = { term: '', [EXTRACT_KIND_PARAM]: '' } as const

export function StudentPrintScreen() {
  return (
    <RequireAdmin>
      <StudentExtract />
    </RequireAdmin>
  )
}

function StudentExtract() {
  const text = useDict(resultsText)
  const navigate = useNavigate()
  const { code = '', id = '' } = useParams()
  const { values, setValue } = useTableParams(PARAMS)
  const reference = useAdminReference(code)
  const detail = useSchoolStudent(code, id)
  const edits = usePrintEdits<IssueDetails>()
  const issue = edits.edits ?? EMPTY_ISSUE_DETAILS

  if (detail.isPending || reference.isPending) return <PrintLoading label={text.print.loading} />
  if (detail.isError) return <PrintError error={detail.error} onRetry={() => void detail.refetch()} />

  const data = detail.data
  const selection = selectExtract(data, reference.data, values)
  const { term, international } = selection
  const termOptions = data.terms.map((row) => ({
    value: row.term_id,
    // The second term is where a year-end result is recorded, so it says so.
    label: selection.isYearEndTerm(row.term_id) ? `${row.term_name} — ${text.print.yearEnd}` : row.term_name,
  }))

  return (
    <div className="extract-screen">
      <style>{EXTRACT_CSS}</style>

      <ExtractToolbar
        schoolCode={code}
        onBack={() => navigate(`/admin/schools/${code}/students/${id}`)}
        onFill={edits.open}
        onPickStudent={(student) => navigate(`/admin/schools/${code}/students/${student.id}/print`)}
        term={{ value: term?.term_id ?? '', options: termOptions, onChange: (value) => setValue('term', value) }}
        kind={
          selection.internationalAllowed
            ? {
                value: international ? 'international' : 'standard',
                onChange: (value) => setValue(EXTRACT_KIND_PARAM, value),
                options: [
                  { value: 'standard', label: text.print.kindStandard },
                  { value: 'international', label: text.print.kindInternational },
                ],
              }
            : null
        }
      />

      {edits.isAsking ? (
        <IssueDetailsDialog
          initial={issue}
          autoFilled={selection.autoFilled}
          showPromotion={selection.isYearEnd}
          onClose={edits.close}
          onApply={edits.apply}
          onPrint={edits.applyAndPrint}
        />
      ) : null}

      {term ? (
        <ExtractPage
          data={data}
          term={term}
          gradeLevel={selection.gradeLevel}
          gradeTrack={selection.gradeTrack}
          international={international}
          academicYearId={selection.academicYearId}
          issue={issue}
        />
      ) : null}
    </div>
  )
}
