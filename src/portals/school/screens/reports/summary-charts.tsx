import { formatPercent } from '~/lib/format'
import { useDict } from '~/lib/i18n/use-dict'
import type { ReportSummary } from '~/portals/school/api/types'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { BarChart } from '~/ui/charts/bar-chart'
import { DonutChart } from '~/ui/charts/donut-chart'
import { reportsText } from './reports.i18n'

interface SummaryChartsProps {
  overall: ReportSummary['overall']
  byGrade: ReportSummary['byGrade']
  gradeName: (id: string) => string
}

export function SummaryCharts({ overall, byGrade, gradeName }: SummaryChartsProps) {
  const text = useDict(reportsText)
  const other = Math.max(0, overall.total - overall.passed)

  const gradeBars = byGrade.map((row) => ({
    id: row.grade_id,
    label: gradeName(row.grade_id),
    value: row.total > 0 ? Math.round((row.passed / row.total) * 100) : 0,
    displayValue: formatPercent(row.passed, row.total),
    secondary: `${row.passed}/${row.total}`,
    tone: 'primary' as const,
  }))

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="lg:col-span-5">
        <CardHeader title={text.charts.outcomeSplit} />
        <CardBody>
          <DonutChart
            ariaLabel={text.charts.outcomeSplit}
            centerValue={formatPercent(overall.passed, overall.total)}
            centerLabel={text.stats.passRate}
            segments={[
              { id: 'passed', label: text.stats.passed, value: overall.passed, tone: 'accent' },
              { id: 'other', label: text.charts.other, value: other, tone: 'muted' },
            ]}
          />
        </CardBody>
      </Card>

      {gradeBars.length > 0 ? (
        <Card className="lg:col-span-7">
          <CardHeader title={text.charts.gradePassRate} />
          <CardBody>
            <BarChart
              ariaLabel={text.charts.gradePassRate}
              data={gradeBars}
              maxValue={100}
              orientation="vertical"
            />
          </CardBody>
        </Card>
      ) : null}
    </div>
  )
}
