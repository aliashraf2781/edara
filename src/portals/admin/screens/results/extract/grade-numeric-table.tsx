import type { StudentTermSubject } from '~/portals/admin/api/school-data-types'
import { toArabicDigits } from '../arabic-digits'
import { GROUP_LABEL, groupRuns } from './group-runs'

interface GradeNumericTableProps {
  subjects: readonly StudentTermSubject[]
  absentMark: string
  verdict: (subject: StudentTermSubject, markShown?: boolean) => string
  showGroupRow?: boolean
  showRatingRow?: boolean
}

/** Primary grades 3-6 include group headers and a rating row; preparatory and secondary omit both. */
export function GradeNumericTable({
  subjects,
  absentMark,
  verdict,
  showGroupRow = true,
  showRatingRow = true,
}: GradeNumericTableProps) {
  const numeric = subjects.filter((subject) => subject.grading_type === 'numeric')
  const bodyRowCount = showRatingRow ? 4 : 3

  return (
    <table className="grades">
      <thead>
        {showGroupRow ? (
          <tr className="summary-row">
            <td className="label-col" />
            {groupRuns(subjects).map((run, index) => (
              <td
                key={`${run.group}-${index}`}
                colSpan={run.span}
                className={run.group === 'blank' ? 'blank-cell' : undefined}
              >
                {GROUP_LABEL[run.group]}
              </td>
            ))}
          </tr>
        ) : null}
        <tr>
          <th className="label-col">المادة</th>
          {subjects.map((subject) => (
            <th key={subject.subject_id}>{subject.subject_name}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        <tr className="num-row">
          <td className="label-col">الدرجة النهائية</td>
          {subjects.map((subject) =>
            subject.grading_type === 'numeric' ? (
              <td key={subject.subject_id}>{toArabicDigits(subject.max_score)}</td>
            ) : (
              // The original spans one rotated «اجتياز» cell over all body
              // rows; here it carries this student's own verdict instead.
              <td key={subject.subject_id} rowSpan={bodyRowCount} className="vertical-text">
                <span>{verdict(subject)}</span>
              </td>
            ),
          )}
        </tr>
        <tr className="num-row">
          <td className="label-col">الدرجة الصغرى</td>
          {numeric.map((subject) => (
            <td key={subject.subject_id}>{toArabicDigits(subject.pass_score)}</td>
          ))}
        </tr>
        <tr className="fill-row">
          <td className="label-col">درجة الطالب</td>
          {numeric.map((subject) => (
            <td key={subject.subject_id}>
              {subject.is_absent ? absentMark : toArabicDigits(subject.score)}
            </td>
          ))}
        </tr>
        {showRatingRow ? (
          <tr className="fill-row">
            <td className="label-col">التقييم</td>
            {numeric.map((subject) => (
              <td key={subject.subject_id}>{verdict(subject, true)}</td>
            ))}
          </tr>
        ) : null}
      </tbody>
    </table>
  )
}
