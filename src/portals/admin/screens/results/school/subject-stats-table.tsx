import { formatPercent, formatScore } from '~/lib/format'
import { useDict } from '~/lib/i18n/use-dict'
import type { SubjectStat } from '~/portals/admin/api/school-data-types'
import { DataTable, type Column } from '~/ui/data-table'
import { resultsText } from '../results.i18n'

export function SubjectStatsTable({ rows }: { rows: readonly SubjectStat[] }) {
  const text = useDict(resultsText).school
  const head = text.subjectColumns

  const columns: readonly Column<SubjectStat>[] = [
    { key: 'subject', header: head.subject, cell: (row) => row.subject_name },
    { key: 'type', header: head.type, cell: (row) => text.gradingType[row.grading_type] },
    { key: 'results', header: head.results, numeric: true, cell: (row) => row.total },
    { key: 'passed', header: head.passed, numeric: true, cell: (row) => row.passed },
    { key: 'passRate', header: head.passRate, numeric: true, cell: (row) => formatPercent(row.passed, row.total) },
    {
      key: 'average',
      header: head.average,
      numeric: true,
      // A pass/fail subject has no mean to report, only a pass count.
      cell: (row) => (row.grading_type === 'numeric' ? formatScore(row.average) : '—'),
    },
  ]

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-h2 font-semibold text-ink">{text.bySubject}</h2>
      <DataTable caption={text.bySubject} columns={columns} rows={rows} rowKey={(row) => row.subject_id} />
    </section>
  )
}
