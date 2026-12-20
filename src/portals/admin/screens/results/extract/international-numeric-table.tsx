import type { StudentTermSubject } from '~/portals/admin/api/school-data-types'
import { toArabicDigits } from '../arabic-digits'
import { hasNoRecord, type InternationalColumn } from './international-columns'

interface InternationalNumericTableProps {
  columns: readonly InternationalColumn[]
  showMinRow: boolean
  showRatingRow?: boolean
  absentMark: string
  verdict: (subject: StudentTermSubject, markShown?: boolean) => string
}

const isQualitative = (subject: StudentTermSubject | null) => subject?.grading_type === 'qualitative'

function markCell(subject: StudentTermSubject | null, absentMark: string) {
  if (subject === null) return null
  if (subject.is_absent) return absentMark
  return subject.score != null ? toArabicDigits(subject.score) : null
}

export function InternationalNumericTable({
  columns,
  showMinRow,
  showRatingRow = true,
  absentMark,
  verdict,
}: InternationalNumericTableProps) {
  // A qualitative column spans every row, so it carries its verdict in the first one.
  const rowCount = 2 + (showMinRow ? 1 : 0) + (showRatingRow ? 1 : 0)

  return (
    <table className="grades international">
      <thead>
        <tr>
          <th className="label-col">المادة</th>
          {columns.map(({ slot }) => (
            <th key={slot.key}>{slot.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr className="num-row">
          <td className="label-col">الدرجة النهائية</td>
          {columns.map(({ slot, subject }) =>
            subject && isQualitative(subject) ? (
              <td key={slot.key} rowSpan={rowCount} className="vertical-text">
                <span>{verdict(subject)}</span>
              </td>
            ) : (
              <td key={slot.key}>{subject?.max_score != null ? toArabicDigits(subject.max_score) : null}</td>
            ),
          )}
        </tr>
        {showMinRow ? (
          <tr className="num-row">
            <td className="label-col">الدرجة الصغرى</td>
            {columns.map(({ slot, subject }) =>
              isQualitative(subject) ? null : (
                <td key={slot.key}>{subject?.pass_score != null ? toArabicDigits(subject.pass_score) : null}</td>
              ),
            )}
          </tr>
        ) : null}
        <tr className="fill-row">
          <td className="label-col">درجة الطالب</td>
          {columns.map(({ slot, subject }) =>
            isQualitative(subject) ? null : <td key={slot.key}>{markCell(subject, absentMark)}</td>,
          )}
        </tr>
        {showRatingRow ? (
          <tr className="fill-row">
            <td className="label-col">التقييم</td>
            {columns.map(({ slot, subject }) =>
              isQualitative(subject) ? null : (
                <td key={slot.key}>{subject === null || hasNoRecord(subject) ? null : verdict(subject, true)}</td>
              ),
            )}
          </tr>
        ) : null}
      </tbody>
    </table>
  )
}
