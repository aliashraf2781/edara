import { formatPercent, formatScore } from '~/lib/format'
import { useDict } from '~/lib/i18n/use-dict'
import type { GradeStat } from '~/portals/admin/api/school-data-types'
import { DataTable, type Column } from '~/ui/data-table'
import { resultsText } from '../results.i18n'

export function GradeStatsTable({ rows }: { rows: readonly GradeStat[] }) {
  const text = useDict(resultsText).school
  const head = text.gradeColumns

  const columns: readonly Column<GradeStat>[] = [
    { key: 'grade', header: head.grade, cell: (row) => row.grade_name },
    { key: 'students', header: head.students, numeric: true, cell: (row) => row.students },
    { key: 'results', header: head.results, numeric: true, cell: (row) => row.total },
    { key: 'passed', header: head.passed, numeric: true, cell: (row) => row.passed },
    { key: 'passRate', header: head.passRate, numeric: true, cell: (row) => formatPercent(row.passed, row.total) },
    { key: 'average', header: head.average, numeric: true, cell: (row) => formatScore(row.average) },
  ]

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-h2 font-semibold text-ink">{text.byGrade}</h2>
      <DataTable caption={text.byGrade} columns={columns} rows={rows} rowKey={(row) => row.grade_id} />
    </section>
  )
}
