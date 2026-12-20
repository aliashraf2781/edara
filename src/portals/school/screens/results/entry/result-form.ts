import { z } from 'zod'
import type { ValidationText } from '~/lib/forms/validation.i18n'

export const RESULT_FORM_FIELDS = [
  'student_enrollment_id',
  'subject_id',
  'exam_period_id',
  'score',
  'max_score',
  'qualitative_rating',
  'is_absent',
] as const

const DEFAULT_MAX_SCORE = '100'

/**
 * Only the fields whose shape never depends on the selected subject. Whether
 * score/max_score or qualitative_rating is required depends on the subject's
 * grading type, which `validateMarks` checks on submit — that keeps the
 * resolver static rather than rebuilt whenever the subject changes.
 */
export const makeResultSchema = (v: ValidationText) =>
  z.object({
    student_enrollment_id: z.string().trim().min(1, v.required),
    subject_id: z.string().min(1, v.required),
    exam_period_id: z.string().trim().min(1, v.required),
    // Kept as strings: number inputs hand back strings, and z.coerce would
    // make the form's input and output types diverge.
    score: z.string(),
    max_score: z.string(),
    qualitative_rating: z.string(),
    is_absent: z.boolean(),
  })

export type ResultForm = z.infer<ReturnType<typeof makeResultSchema>>

/**
 * Set when opened from a student's report card to fix one already-known cell
 * (e.g. a blank draft an import left behind) — the student, subject and term
 * are already correct, so the form shows them as read-only facts.
 */
export type ResultEditContext = {
  studentEnrollmentId: string
  studentName: string
  subjectId: string
  subjectName: string
  examPeriodId: string
  termName: string
  gradingType: 'numeric' | 'qualitative'
  score: number | null
  maxScore: number | null
  qualitativeRating: string | null
  isAbsent: boolean
}

const asText = (value: number | null | undefined, fallback: string) =>
  value === null || value === undefined ? fallback : String(value)

export const valuesFromEditContext = (context: ResultEditContext | undefined): ResultForm => ({
  student_enrollment_id: context?.studentEnrollmentId ?? '',
  subject_id: context?.subjectId ?? '',
  exam_period_id: context?.examPeriodId ?? '',
  score: asText(context?.score, ''),
  max_score: asText(context?.maxScore, DEFAULT_MAX_SCORE),
  qualitative_rating: context?.qualitativeRating ?? '',
  is_absent: context?.isAbsent ?? false,
})
