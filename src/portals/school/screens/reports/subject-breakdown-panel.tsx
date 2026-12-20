import { formatPercent, formatScore } from '~/lib/format'
import { useDict } from '~/lib/i18n/use-dict'
import { useGradeTermResults } from '~/portals/school/api/grade-term-results'
import { schoolText } from '~/portals/school/school.i18n'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { BarChart } from '~/ui/charts/bar-chart'
import { DataTable, type Column } from '~/ui/data-table'
import { ErrorState } from '~/ui/error-state'
import { reportsText } from './reports.i18n'
import { subjectRows, type SubjectRow } from './subject-rows'

export function SubjectBreakdownPanel({ termId, gradeId }: { termId: string; gradeId: string }) {
  const text = useDict(reportsText)
  const shell = useDict(schoolText)
  const results = useGradeTermResults(termId, gradeId)

  const rows = subjectRows(results.data ?? [], gradeId)

  if (results.isError) {
    return <ErrorState error={results.error} onRetry={() => void results.refetch()} labels={shell.error} />
  }

  const columns: readonly Column<SubjectRow>[] = [
    {
      key: 'subject',
      header: text.subjectColumns.subject,
      sortValue: (row) => row.subject_name,
      cell: (row) => <span className="font-medium text-ink">{row.subject_name}</span>,
    },
    {
      key: 'type',
      header: text.subjectColumns.gradingType,
      sortValue: (row) => row.grading_type,
      cell: (row) => text.gradingTypes[row.grading_type],
    },
    { key: 'total', header: text.subjectColumns.total, numeric: true, sortValue: (row) => row.total, cell: (row) => row.total },
    { key: 'passed', header: text.subjectColumns.passed, numeric: true, sortValue: (row) => row.passed, cell: (row) => row.passed },
    {
      key: 'rate',
      header: text.subjectColumns.passRate,
      numeric: true,
      sortValue: (row) => (row.total > 0 ? row.passed / row.total : -1),
      cell: (row) => formatPercent(row.passed, row.total),
    },
    {
      key: 'average',
      header: text.subjectColumns.average,
      numeric: true,
      sortValue: (row) => row.average,
      cell: (row) => (row.average === null ? shell.common.none : formatScore(row.average)),
    },
  ]

  const chartData = rows.slice(0, 10).map((row) => ({
    id: row.subject_id,
    label: row.subject_name,
    value: row.total > 0 ? Math.round((row.passed / row.total) * 100) : 0,
    displayValue: formatPercent(row.passed, row.total),
    secondary: `${row.passed}/${row.total}`,
    tone: 'info' as const,
  }))

  return (
    <Card>
      <CardHeader title={text.bySubject} />
      <CardBody className="flex flex-col gap-6 p-0">
        <div className="flex flex-col gap-4 px-6 pt-5">
          <p className="text-small text-muted">{text.bySubjectHint}</p>
          {chartData.length > 0 ? (
            <BarChart ariaLabel={text.charts.subjectPassRate} data={chartData} maxValue={100} />
          ) : null}
        </div>
        <DataTable
          caption={text.bySubject}
          columns={columns}
          rows={rows}
          rowKey={(row) => row.subject_id}
          isLoading={results.isLoading}
        />
      </CardBody>
    </Card>
  )
}
