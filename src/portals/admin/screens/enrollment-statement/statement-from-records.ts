import type { AdminReference, StudentDetail } from '~/portals/admin/api/school-data-types'
import { yearRange } from '../print/academic-year'
import { gradeAtLevel } from '../results/extract/grade-stage'
import { resolveGradeLevel, resolveGradeTrack } from '../results/grade-name'
import { EMPTY_ISSUE_SLOTS, type StatementDetails } from './statement-details'

/** What the school's records already say, before the officer edits anything. */
export function fromRecords(data: StudentDetail, reference: AdminReference | undefined): StatementDetails {
  const { student, school } = data
  const classroom = reference?.classrooms.find((room) => room.id === student.classroom_id)
  const refGrade = reference?.grades.find((row) => row.id === student.grade_id)
  const level = resolveGradeLevel({
    gradeLevel: data.grade_level,
    referenceLevel: refGrade?.level,
    gradeName: data.grade_name,
    referenceName: refGrade?.name,
  })
  const stage = gradeAtLevel(level)
  const track = resolveGradeTrack({
    gradeLevel: level,
    gradeName: data.grade_name,
    referenceName: refGrade?.name,
    classroomName: classroom?.name ?? data.classroom_name,
  })
  const baseGrade = stage ? `${stage.ordinal} ${stage.stage}` : data.grade_name
  const grade = stage && track ? `${baseGrade} (${track})` : baseGrade
  const years = yearRange(classroom?.academic_year_id)

  return {
    ...EMPTY_ISSUE_SLOTS,
    grade,
    schoolName: school.name,
    yearFrom: years.from,
    yearTo: years.to,
    studentName: [student.first_name, student.father_name, student.family_name]
      .filter((part) => part !== '')
      .join(' '),
    registrationNo: student.student_code,
  }
}
