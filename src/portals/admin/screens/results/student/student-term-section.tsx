import { formatScore } from '~/lib/format'
import { useDict } from '~/lib/i18n/use-dict'
import type { StudentTermStats, StudentTermSubject } from '~/portals/admin/api/school-data-types'
import { DataTable, type Column } from '~/ui/data-table'
import { Stamp } from '~/ui/stamp'
import { MarkCell, VerdictStamp } from '../result-cells'
import { resultsText } from '../results.i18n'
import { StatCards } from '../stat-cards'

interface StudentTermSectionProps {
  term: StudentTermStats
  studentName: string
}

/** A term with no marks, ratings or absences recorded has not been uploaded. */
const isUploaded = (term: StudentTermStats) =>
  term.subjects.some((row) => row.score !== null || row.qualitative_rating !== null || row.is_absent)

export function StudentTermSection({ term, studentName }: StudentTermSectionProps) {
  const results = useDict(resultsText)
  const text = results.student
  const absentLabel = results.reportCard.absent
  const verdicts = { passed: text.passed, failed: text.failed }
  const head = text.subjectColumns

  const columns: readonly Column<StudentTermSubject>[] = [
    { key: 'subject', header: head.subject, cell: (row) => row.subject_name },
    {
      key: 'mark',
      header: head.mark,
      numeric: true,
      cell: (row) => <MarkCell value={row} absentLabel={absentLabel} />,
    },
    { key: 'finalMark', header: head.finalMark, numeric: true, cell: (row) => row.max_score ?? '—' },
    { key: 'minMark', header: head.minMark, numeric: true, cell: (row) => row.pass_score ?? '—' },
    {
      key: 'verdict',
      header: head.verdict,
      cell: (row) =>
        row.is_absent ? (
          <Stamp tone="neutral">{absentLabel}</Stamp>
        ) : (
          <VerdictStamp passed={row.passed} labels={verdicts} />
        ),
    },
  ]

  const figures = [
    { label: text.totals.total, value: String(term.total) },
    { label: text.totals.outOf, value: String(term.out_of) },
    { label: text.totals.percent, value: term.percent == null ? '—' : `${formatScore(term.percent)}%` },
    { label: text.totals.average, value: formatScore(term.average) },
    { label: text.totals.subjectsPassed, value: `${term.passed} / ${term.subjects.length}` },
  ]

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-h1 font-semibold text-ink">{term.term_name}</h2>
        <div className="flex items-center gap-3">
          <span className="label-micro">{text.verdict}</span>
          {isUploaded(term) ? (
            <VerdictStamp passed={term.verdict === 'passed'} labels={verdicts} />
          ) : (
            <Stamp tone="neutral">{text.notUploaded}</Stamp>
          )}
        </div>
      </div>

      <StatCards items={figures} />

      <DataTable
        caption={`${studentName} — ${term.term_name}`}
        columns={columns}
        rows={term.subjects}
        rowKey={(row) => row.subject_id}
      />
    </section>
  )
}
