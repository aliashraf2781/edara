import type { AdminReference, StudentDetail } from '~/portals/admin/api/school-data-types'
import { yearRange } from '../print/academic-year'
import { EMPTY_ISSUE_SLOTS, type StatementDetails } from './statement-details'

/** Grade level -> ordinal word, printed as «ال[ordinal] الابتدائي». */
const ORDINAL_WORDS: Record<number, string> = {
  1: 'أول',
  2: 'ثاني',
  3: 'ثالث',
  4: 'رابع',
  5: 'خامس',
  6: 'سادس',
}

/** What the school's records already say, before the officer edits anything. */
export function fromRecords(data: StudentDetail, reference: AdminReference | undefined): StatementDetails {
  const { student, school } = data
  const classroom = reference?.classrooms.find((room) => room.id === student.classroom_id)
  const level = reference?.grades.find((row) => row.id === student.grade_id)?.level
  const ordinal = level !== undefined ? ORDINAL_WORDS[level] : undefined
  const years = yearRange(classroom?.academic_year_id)

  return {
    ...EMPTY_ISSUE_SLOTS,
    grade: ordinal ? `ال${ordinal} الابتدائي` : data.grade_name,
    schoolName: school.name,
    yearFrom: years.from,
    yearTo: years.to,
    studentName: [student.first_name, student.father_name, student.family_name]
      .filter((part) => part !== '')
      .join(' '),
    registrationNo: student.student_code,
  }
}
