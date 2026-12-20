import type { AdminReference, StudentDetail } from '~/portals/admin/api/school-data-types'
import { canIssueInternational, parseExtractKind } from '../extract-kind'
import { resolveGradeLevel, resolveGradeTrack } from '../grade-name'
import { yearRange } from '~/portals/admin/screens/print/academic-year'
import { gradeAtLevel, termNumberOf } from './grade-stage'

const YEAR_END_TERM = 2

interface SelectionParams {
  term: string
  kind: string
}

/** Resolves which term, grade and form the print screen shows from the record and the URL. */
export function selectExtract(data: StudentDetail, reference: AdminReference | undefined, params: SelectionParams) {
  const referenceTerms = reference?.terms ?? []
  // The year-end result (the second term) is the default; the first only when it is the only one.
  const term =
    data.terms.find((row) => row.term_id === params.term) ??
    data.terms.find((row) => termNumberOf(row, referenceTerms) === YEAR_END_TERM) ??
    data.terms[0]
  const classroom = reference?.classrooms.find((room) => room.id === data.student.classroom_id)
  const grade = reference?.grades.find((row) => row.id === data.student.grade_id)
  const gradeLevel = resolveGradeLevel({
    gradeLevel: data.grade_level,
    referenceLevel: grade?.level,
    gradeName: data.grade_name,
    referenceName: grade?.name,
  })
  const gradeTrack = resolveGradeTrack({
    gradeLevel,
    gradeName: data.grade_name,
    referenceName: grade?.name,
    classroomName: classroom?.name ?? data.classroom_name,
  })
  // A stale `?kind=international` on a certificate year (9 or 12) quietly
  // falls back to the standard extract.
  const internationalAllowed = canIssueInternational(gradeLevel)
  const years = yearRange(classroom?.academic_year_id)
  const isYearEndTerm = (termId: string) => {
    const row = data.terms.find((candidate) => candidate.term_id === termId)
    return row ? termNumberOf(row, referenceTerms) === YEAR_END_TERM : false
  }

  return {
    term,
    gradeLevel,
    gradeTrack,
    internationalAllowed,
    international: internationalAllowed && parseExtractKind(params.kind) === 'international',
    academicYearId: classroom?.academic_year_id,
    isYearEnd: term ? isYearEndTerm(term.term_id) : false,
    isYearEndTerm,
    autoFilled: {
      gradeOrdinal: gradeAtLevel(gradeLevel)?.ordinal ?? '',
      nextOrdinal: gradeAtLevel(gradeLevel === undefined ? undefined : gradeLevel + 1)?.ordinal ?? '',
      yearFrom: years.from,
      yearTo: years.to,
      seatNo: data.student.seat_no,
      // The round (الدور) is the officer's choice in the issue dialog, never derived from the term.
      round: '',
    },
  }
}
