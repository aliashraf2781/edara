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
    {
      key: 'school',
      header: head.school,
      sortValue: (row) => row.name,
      cell: (row) => <span className="font-medium text-ink">{row.name}</span>,
    },
    {
      key: 'code',
      header: head.code,
      sortValue: (row) => row.code,
      cell: (row) => (
        <span className="font-mono text-small text-muted" dir="ltr">
          {row.code}
        </span>
      ),
    },
    {
      key: 'students',
      header: head.students,
      numeric: true,
      sortValue: (row) => row.students,
      cell: (row) => row.students,
    },
    {
      key: 'results',
      header: head.results,
      numeric: true,
      sortValue: (row) => row.results,
      cell: (row) => row.results,
    },
    {
      key: 'passRate',
      header: head.passRate,
      numeric: true,
      sortValue: (row) => (row.results > 0 ? row.passed / row.results : -1),
      cell: (row) => formatPercent(row.passed, row.results),
    },
    {
      key: 'average',
      header: head.average,
      numeric: true,
      sortValue: (row) => row.average,
      cell: (row) => formatScore(row.average),
    },
    {
      key: 'actions',
      header: head.actions,
      cell: (row) => (
        <div className="flex justify-end" onClick={(event) => event.stopPropagation()}>
          <Button variant="ghost" size="sm" onClick={() => navigate(`/admin/schools/${row.code}/results`)}>
            {text.open}
          </Button>
        </div>
      ),
    },
  ]
}
