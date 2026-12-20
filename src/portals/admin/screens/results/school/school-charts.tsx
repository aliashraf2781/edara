import { formatPercent } from '~/lib/format'
import { useDict } from '~/lib/i18n/use-dict'
import type { SchoolStats } from '~/portals/admin/api/school-data-types'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { BarChart } from '~/ui/charts/bar-chart'
import { resultsText } from '../results.i18n'

export function SchoolCharts({ figures }: { figures: SchoolStats }) {
  const text = useDict(resultsText).school
  if (figures.byGrade.length === 0 && figures.bySubject.length === 0) return null

  const gradeBars = figures.byGrade.map((row) => ({
    id: row.grade_id,
    label: row.grade_name,
    value: row.total > 0 ? Math.round((row.passed / row.total) * 100) : 0,
    displayValue: formatPercent(row.passed, row.total),
    secondary: `${row.passed}/${row.total}`,
    tone: 'primary' as const,
  }))

  const subjectBars = figures.bySubject.slice(0, 10).map((row) => ({
    id: row.subject_id,
    label: row.subject_name,
    value: row.total > 0 ? Math.round((row.passed / row.total) * 100) : 0,
    displayValue: formatPercent(row.passed, row.total),
    secondary: `${row.passed}/${row.total}`,
    tone: 'info' as const,
  }))

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      {gradeBars.length > 0 ? (
        <Card>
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

      {subjectBars.length > 0 ? (
        <Card>
          <CardHeader title={text.charts.subjectPassRate} />
          <CardBody>
            <BarChart
              ariaLabel={text.charts.subjectPassRate}
              data={subjectBars}
              maxValue={100}
            />
          </CardBody>
        </Card>
      ) : null}
    </div>
  )
}
