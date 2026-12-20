import type { StudentTermSubject } from '~/portals/admin/api/school-data-types'
import type { InternationalColumn } from './international-columns'

interface InternationalRatingsTableProps {
  columns: readonly InternationalColumn[]
  verdict: (subject: StudentTermSubject) => string
}

export function InternationalRatingsTable({ columns, verdict }: InternationalRatingsTableProps) {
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
        <tr className="fill-row">
          <td className="label-col">تقديرات الطالب</td>
          {columns.map(({ slot, subject }) => (
            <td key={slot.key}>{subject ? verdict(subject) : null}</td>
          ))}
        </tr>
      </tbody>
    </table>
  )
}
