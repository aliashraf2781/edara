import { useDict } from '~/lib/i18n/use-dict'
import type { ImportReport } from '~/portals/school/api/import-types'
import { Button } from '~/ui/button'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { Icon } from '~/ui/icon'
import { importsText } from './imports.i18n'
import { ReportBanner } from './report-banner'
import { bannerKindOf } from './report-banner-kind'
import { ReportErrorsTable } from './report-errors-table'

interface ImportReportPanelProps {
  report: ImportReport
  onStartOver?: () => void
  /** The grade this import went to. */
  gradeName?: string | null
  /** Set when the backend read the term off the sheet itself, not an explicit param. */
  detectedTermName?: string | null
  /** Polling gave up while the import was still processing. */
  timedOut?: boolean
}

function StatTile({ label, value }: { label: string; value: number | null }) {
  return (
    <div className="flex flex-col gap-1 rounded-control border border-line bg-sunken px-4 py-3">
      <span className="label-micro">{label}</span>
      <span className="font-mono text-h1 text-ink">{value ?? '—'}</span>
    </div>
  )
}

function InfoLine({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-2 text-small text-muted">
      <Icon name="info" className="size-4 text-accent" />
      {children}
    </p>
  )
}

/**
 * Uploads are per-cell, not all-or-nothing. The headline counts students; the
 * recorded tile counts individual subject marks.
 */
export function ImportReportPanel({ report, onStartOver, gradeName, detectedTermName, timedOut = false }: ImportReportPanelProps) {
  const text = useDict(importsText)
  const kind = bannerKindOf(report, timedOut)
  const isProcessing = kind === 'processing' || kind === 'stalled'
  const hasResults = kind === 'clean' || kind === 'partial'
  const counts = isProcessing ? null : report

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader
          title={text.summaryTitle}
          action={onStartOver ? <Button onClick={onStartOver}>{text.startOver}</Button> : undefined}
        />
        <CardBody className="flex flex-col gap-4">
          <ReportBanner report={report} kind={kind} />

          {hasResults ? <p className="text-small text-muted">{text.importedResultsHint(report.imported_rows)}</p> : null}
          {kind !== 'failed' && !isProcessing && report.studentsCreated > 0 ? (
            <InfoLine>{text.studentsCreatedHint(report.studentsCreated)}</InfoLine>
          ) : null}
          {gradeName ? <InfoLine>{text.gradeLine(gradeName, report.gradeDetectedFromSheet)}</InfoLine> : null}
          {detectedTermName ? <InfoLine>{text.detectedFromSheet(null, detectedTermName)}</InfoLine> : null}

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <StatTile label={text.stats.total} value={counts?.total_rows ?? null} />
            <StatTile label={text.stats.valid} value={counts?.valid_rows ?? null} />
            <StatTile label={text.stats.invalid} value={counts?.invalid_rows ?? null} />
            <StatTile label={text.stats.imported} value={counts?.imported_rows ?? null} />
          </div>
        </CardBody>
      </Card>

      {isProcessing || (kind === 'clean' && report.errors.length === 0) ? null : (
        <ReportErrorsTable errors={report.errors} />
      )}
    </div>
  )
}
