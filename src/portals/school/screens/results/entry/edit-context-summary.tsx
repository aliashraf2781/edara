import { useDict } from '~/lib/i18n/use-dict'
import { resultsText } from '../results.i18n'
import type { ResultEditContext } from './result-form'

/** Already known from the report-card cell that was clicked, so shown as facts rather than pickers. */
export function EditContextSummary({ context }: { context: ResultEditContext }) {
  const text = useDict(resultsText)
  const rows = [
    { label: text.columns.student, value: context.studentName },
    { label: text.columns.subject, value: context.subjectName },
    { label: text.filters.term, value: context.termName },
  ]

  return (
    <div className="flex flex-col gap-1 rounded-control border border-line bg-sunken px-3 py-2 text-small">
      {rows.map((row) => (
        <p key={row.label} className="text-ink">
          <span className="text-muted">{row.label}: </span>
          {row.value}
        </p>
      ))}
    </div>
  )
}
