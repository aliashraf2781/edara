import type { Student, StudentTermSubject } from '~/portals/school/api/types'
import { fullName } from '../students/student-name'
import type { ResultEditContext } from './entry/result-form'

interface EditContextInput {
  student: Student
  subject: StudentTermSubject
  termId: string
  termName: string
}

/** Undefined when the student has no current enrollment, since a result is saved against one. */
export function buildEditContext({ student, subject, termId, termName }: EditContextInput): ResultEditContext | undefined {
  const enrollmentId = student.current_enrollment?.id
  if (!enrollmentId) return undefined

  return {
    studentEnrollmentId: enrollmentId,
    studentName: fullName(student),
    subjectId: subject.subject_id,
    subjectName: subject.subject_name,
    examPeriodId: termId,
    termName,
    gradingType: subject.grading_type,
    score: subject.score,
    maxScore: subject.max_score,
    qualitativeRating: subject.qualitative_rating,
    isAbsent: subject.is_absent,
  }
}
