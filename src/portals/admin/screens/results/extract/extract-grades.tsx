import type { StudentTermSubject } from '~/portals/admin/api/school-data-types'
import { useDict } from '~/lib/i18n/use-dict'
import { pickInternationalSubjects } from '../subject-slots'
import { resultsText } from '../results.i18n'
import { GradeNumericTable } from './grade-numeric-table'
import { GradeRatingsTable } from './grade-ratings-table'
import { isNumericInternational, showsMinimumRow } from './international-columns'
import { InternationalNumericTable } from './international-numeric-table'
import { InternationalRatingsTable } from './international-ratings-table'
import { subjectVerdict } from './verdict'

interface ExtractGradesProps {
  subjects: readonly StudentTermSubject[]
  gradeLevel: number | undefined
  /** The international-education form: primary only, three subjects. */
  international: boolean
}

export function ExtractGrades({ subjects, gradeLevel, international }: ExtractGradesProps) {
  const labels = useDict(resultsText).print
  const verdict = (subject: StudentTermSubject) => subjectVerdict(subject, gradeLevel, labels)

  if (international) {
    // Always exactly the three printed columns: a subject with no record stays
    // an empty column to fill by hand, rather than shifting the others.
    const columns = pickInternationalSubjects(subjects, gradeLevel)
    return isNumericInternational(columns) ? (
      <InternationalNumericTable
        columns={columns}
        showMinRow={showsMinimumRow(gradeLevel)}
        absentMark={labels.absentMark}
        verdict={verdict}
      />
    ) : (
      <InternationalRatingsTable columns={columns} verdict={verdict} />
    )
  }

  // Grades 1-2 never carry a numeric mark: their form is one row of ratings.
  const allQualitative = subjects.length > 0 && subjects.every((subject) => subject.grading_type !== 'numeric')
  return allQualitative ? (
    <GradeRatingsTable subjects={subjects} verdict={verdict} />
  ) : (
    <GradeNumericTable subjects={subjects} absentMark={labels.absentMark} verdict={verdict} />
  )
}
