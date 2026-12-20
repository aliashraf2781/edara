import type { StudentTermSubject } from '~/portals/admin/api/school-data-types'

interface GradeRatingsTableProps {
  subjects: readonly StudentTermSubject[]
  verdict: (subject: StudentTermSubject) => string
}

/** Grades 1-2: one row of ratings, no numeric section. */
export function GradeRatingsTable({ subjects, verdict }: GradeRatingsTableProps) {
  return (
    <table className="grades">
      <thead>
        <tr>
          <th className="label-col">المادة</th>
          {subjects.map((subject) => (
            <th key={subject.subject_id}>{subject.subject_name}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr className="fill-row">
          <td className="label-col">تقديرات الطالب</td>
          {subjects.map((subject) => (
            <td key={subject.subject_id}>{verdict(subject)}</td>
          ))}
        </tr>
      </tbody>
    </table>
  )
}
