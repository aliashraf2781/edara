import { useNavigate } from 'react-router'
import { formatPercent } from '~/lib/format'
import { useDict } from '~/lib/i18n/use-dict'
import type { SchoolStats } from '~/portals/admin/api/school-data-types'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { BarChart } from '~/ui/charts/bar-chart'
import { DonutChart } from '~/ui/charts/donut-chart'
import { resultsText } from '../results.i18n'

interface InsightsChartsProps {
  rows: readonly SchoolStats[]
  totals: { results: number; passed: number }
}

export function InsightsCharts({ rows, totals }: InsightsChartsProps) {
  const text = useDict(resultsText).overview
  const navigate = useNavigate()
  if (rows.length === 0 || totals.results === 0) return null

  const other = Math.max(0, totals.results - totals.passed)
  const topSchools = rows.slice(0, 8).map((row) => ({
    id: row.code,
    label: row.name,
    value: row.results > 0 ? Math.round((row.passed / row.results) * 100) : 0,
    displayValue: formatPercent(row.passed, row.results),
    secondary: `${row.passed}/${row.results}`,
    tone: 'primary' as const,
  }))

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="lg:col-span-7">
        <CardHeader title={text.charts.topSchools} />
        <CardBody>
          <BarChart
            ariaLabel={text.charts.topSchools}
            data={topSchools}
            maxValue={100}
            onSelect={(code) => navigate(`/admin/schools/${code}/results`)}
          />
        </CardBody>
      </Card>

      <Card className="lg:col-span-5">
        <CardHeader title={text.charts.passBreakdown} />
        <CardBody>
          <DonutChart
            ariaLabel={text.charts.passBreakdown}
            centerValue={formatPercent(totals.passed, totals.results)}
            centerLabel={text.stats.passRate}
            segments={[
              { id: 'passed', label: text.charts.passed, value: totals.passed, tone: 'accent' },
              { id: 'other', label: text.charts.other, value: other, tone: 'muted' },
            ]}
          />
        </CardBody>
      </Card>
    </div>
  )
}
