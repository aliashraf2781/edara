import { useNavigate } from 'react-router'
import { formatPercent, formatScore } from '~/lib/format'
import { useDict } from '~/lib/i18n/use-dict'
import type { SchoolStats } from '~/portals/admin/api/school-data-types'
import { Button } from '~/ui/button'
import type { Column } from '~/ui/data-table'
import { resultsText } from '../results.i18n'

export function useOverviewColumns(): readonly Column<SchoolStats>[] {
  const text = useDict(resultsText).overview
  const navigate = useNavigate()
  const head = text.columns

  return [
    { key: 'school', header: head.school, cell: (row) => row.name },
    {
      key: 'code',
      header: head.code,
      cell: (row) => (
        <span className="font-mono text-small" dir="ltr">
          {row.code}
        </span>
      ),
    },
    { key: 'students', header: head.students, numeric: true, cell: (row) => row.students },
    { key: 'results', header: head.results, numeric: true, cell: (row) => row.results },
    { key: 'passRate', header: head.passRate, numeric: true, cell: (row) => formatPercent(row.passed, row.results) },
    { key: 'average', header: head.average, numeric: true, cell: (row) => formatScore(row.average) },
    {
      key: 'actions',
      header: head.actions,
      cell: (row) => (
        <div className="flex justify-end" onClick={(event) => event.stopPropagation()}>
          <Button variant="ghost" onClick={() => navigate(`/admin/schools/${row.code}/results`)}>
            {text.open}
          </Button>
        </div>
      ),
    },
  ]
}
