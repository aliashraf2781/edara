import { useDict } from '~/lib/i18n/use-dict'
import { useImportHistory } from '~/portals/school/api/imports'
import { useCurriculumNames } from '~/portals/school/api/use-term-options'
import { PageHeader } from '~/ui/page-header'
import { DeleteImportDialog } from './delete-import-dialog'
import { ImportHistory } from './import-history'
import { ImportReportPanel } from './import-report-panel'
import { importsText } from './imports.i18n'
import { UploadCard } from './upload-card'
import { useEffectiveYearId } from './use-effective-year'
import { useImportDeletion } from './use-delete-import'
import { useImportSubmit } from './use-import-submit'
import { useSelectedReport } from './use-selected-report'
import { useTermSelection } from './use-term-selection'
import { useUploadForm } from './use-upload-form'

export function ImportsScreen() {
  const text = useDict(importsText)
  const { termName, gradeName } = useCurriculumNames()
  const history = useImportHistory()
  const form = useUploadForm()
  const selection = useTermSelection(form)
  const selected = useSelectedReport()
  const academicYearId = useEffectiveYearId(form.academicYearId, form.needsAcademicYear)

  // The same file (by name) already uploaded: point at that import instead of
  // queuing another batch. A failed or rolled-back import may be retried.
  const earlier =
    form.file === null
      ? undefined
      : (history.data?.data ?? []).find(
          (row) => row.file_name === form.file?.name && row.status !== 'failed' && row.status !== 'rolled_back',
        )

  const { submit, isUploading, resetUpload } = useImportSubmit({
    form,
    academicYearId,
    earlier,
    onUploaded: selected.setReportId,
  })
  const deletion = useImportDeletion((id) => {
    if (selected.reportId === id) selected.setReportId(null)
  })

  const startOver = () => {
    selected.setReportId(null)
    form.clearPicks()
    resetUpload()
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={text.title} description={text.description} />

      <UploadCard
        form={form}
        selection={selection}
        academicYearId={academicYearId}
        earlier={earlier}
        isUploading={isUploading}
        onSubmit={() => void submit()}
        onViewReport={selected.setReportId}
      />

      {selected.report ? (
        <ImportReportPanel
          report={selected.report}
          onStartOver={startOver}
          gradeName={gradeName(selected.report.grade_id)}
          detectedTermName={selected.report.termDetectedFromSheet ? termName(selected.report.term_id) : null}
          timedOut={selected.timedOut}
        />
      ) : null}

      <ImportHistory history={history} onView={selected.setReportId} onDelete={deletion.ask} />
      <DeleteImportDialog deletion={deletion} />
    </div>
  )
}
