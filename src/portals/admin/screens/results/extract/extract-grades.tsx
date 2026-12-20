import type { StudentTermSubject } from '~/portals/admin/api/school-data-types'
import { useDict } from '~/lib/i18n/use-dict'
import { pickInternationalSubjects } from '../subject-slots'
import { resultsText } from '../results.i18n'
import { GradeNumericTable } from './grade-numeric-table'
import { GradeRatingsTable } from './grade-ratings-table'
import { isNumericInternational, showsMinimumRow, showsRatingRow } from './international-columns'
import { InternationalNumericTable } from './international-numeric-table'
import { InternationalRatingsTable } from './international-ratings-table'
import { subjectVerdict } from './verdict'

interface ExtractGradesProps {
  subjects: readonly StudentTermSubject[]
  gradeLevel: number | undefined
  /** The international-education form (national identity subjects). */
  international: boolean
}

export function ExtractGrades({ subjects, gradeLevel, international }: ExtractGradesProps) {
  const labels = useDict(resultsText).print
  const verdict = (subject: StudentTermSubject, markShown = false) =>
    subjectVerdict(subject, labels, markShown)

  if (international) {
    // Keep the fixed national-identity columns for this grade: a subject with
    // no record stays empty to fill by hand, rather than shifting the others.
    const columns = pickInternationalSubjects(subjects, gradeLevel)
    return isNumericInternational(columns) ? (
      <InternationalNumericTable
        columns={columns}
        showMinRow={showsMinimumRow(gradeLevel)}
        showRatingRow={showsRatingRow(gradeLevel)}
        absentMark={labels.absentMark}
        verdict={verdict}
      />
    ) : (
      <InternationalRatingsTable columns={columns} verdict={verdict} />
    )
  }

  // Grades 1-2 never carry a numeric mark: their form is one row of ratings.
  const allQualitative = subjects.length > 0 && subjects.every((subject) => subject.grading_type !== 'numeric')
  // Preparatory and secondary grades (7+) omit the primary category header and rating rows.
  const isPostPrimary = gradeLevel !== undefined && gradeLevel >= 7
  return allQualitative ? (
    <GradeRatingsTable subjects={subjects} verdict={verdict} />
  ) : (
    <GradeNumericTable
      subjects={subjects}
      absentMark={labels.absentMark}
      verdict={verdict}
      showGroupRow={!isPostPrimary}
      showRatingRow={!isPostPrimary}
    />
  )
}
