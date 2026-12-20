import { formatPercent, formatScore } from '~/lib/format'
import { useDict } from '~/lib/i18n/use-dict'
import { useReportSummary } from '~/portals/school/api/reports'
import type { ReportSummary } from '~/portals/school/api/types'
import { useCurriculumNames } from '~/portals/school/api/use-term-options'
import { schoolText } from '~/portals/school/school.i18n'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { DataTable, type Column } from '~/ui/data-table'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { InfoNote } from '~/ui/info-note'
import { KpiCard, KpiGrid } from '~/ui/kpi-card'
import { LoadingBlock } from '~/ui/loading-block'
import { reportsText } from './reports.i18n'
import { SummaryCharts } from './summary-charts'

type GradeRow = ReportSummary['byGrade'][number]

export function SummaryPanel({ termId, showByGrade }: { termId: string; showByGrade: boolean }) {
  const text = useDict(reportsText)
  const shell = useDict(schoolText)
  const summary = useReportSummary(termId)
  const { gradeName } = useCurriculumNames()

  if (termId === '') {
    return <EmptyState title={shell.pickers.pickTerm} description={text.pickTermBody} />
  }

  if (summary.isPending) {
    return <LoadingBlock label={shell.guard.loading} />
  }

  if (summary.isError) {
    return <ErrorState error={summary.error} onRetry={() => void summary.refetch()} labels={shell.error} />
  }

  const { overall, byGrade } = summary.data

  if (overall.total === 0) {
    return <EmptyState title={text.noData} description={text.emptyBody} />
  }

  const passPct = overall.total > 0 ? Math.round((overall.passed / overall.total) * 100) : 0

  const columns: readonly Column<GradeRow>[] = [
    {
      key: 'grade',
      header: text.columns.grade,
      sortValue: (row) => gradeName(row.grade_id),
      cell: (row) => <span className="font-medium text-ink">{gradeName(row.grade_id)}</span>,
    },
    { key: 'total', header: text.columns.total, numeric: true, sortValue: (row) => row.total, cell: (row) => row.total },
    { key: 'passed', header: text.columns.passed, numeric: true, sortValue: (row) => row.passed, cell: (row) => row.passed },
    {
      key: 'rate',
      header: text.columns.passRate,
      numeric: true,
      sortValue: (row) => (row.total > 0 ? row.passed / row.total : -1),
      cell: (row) => formatPercent(row.passed, row.total),
    },
    {
      key: 'average',
      header: text.columns.average,
      numeric: true,
      sortValue: (row) => row.average,
      cell: (row) => formatScore(row.average),
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <InfoNote>{text.publishedOnly}</InfoNote>

      <KpiGrid columns={3}>
        <KpiCard
          variant="inverted"
          label={text.stats.passRate}
          value={formatPercent(overall.passed, overall.total)}
          detail={`${overall.passed} / ${overall.total}`}
          progress={passPct}
        />
        <KpiCard label={text.stats.average} value={formatScore(overall.average)} />
        <KpiCard label={text.stats.total} value={String(overall.total)} />
      </KpiGrid>

      {showByGrade ? (
        <>
          <SummaryCharts overall={overall} byGrade={byGrade} gradeName={gradeName} />
          <Card>
            <CardHeader title={text.byGrade} />
            <CardBody className="p-0">
              <DataTable
                caption={text.byGrade}
                columns={columns}
                rows={byGrade}
                rowKey={(row) => row.grade_id}
              />
            </CardBody>
          </Card>
        </>
      ) : null}
    </div>
  )
}
