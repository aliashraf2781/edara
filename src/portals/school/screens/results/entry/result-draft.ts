import type { ValidationText } from '~/lib/forms/validation.i18n'
import type { ResultDraft } from '~/portals/school/api/results'
import type { QualitativeRating } from '~/portals/school/api/types'
import type { ResultForm } from './result-form'

type MarkError = { field: 'qualitative_rating' | 'max_score' | 'score'; message: string }

/** The score/rating requirement depends on the subject's grading type, so it is checked here, not in zod. */
export function validateMarks(values: ResultForm, isQualitative: boolean, v: ValidationText): MarkError | null {
  if (values.is_absent) return null
  if (isQualitative) {
    return values.qualitative_rating === '' ? { field: 'qualitative_rating', message: v.required } : null
  }
  if (Number(values.max_score) < 1) return { field: 'max_score', message: v.required }
  if (values.score === '' || Number(values.score) > Number(values.max_score)) {
    return { field: 'score', message: v.scoreRange }
  }
  return null
}

function marksOf(values: ResultForm, isQualitative: boolean): Partial<ResultDraft> {
  if (values.is_absent) return {}
  if (isQualitative) return { qualitative_rating: values.qualitative_rating as QualitativeRating }
  return {
    max_score: Number(values.max_score),
    ...(values.score === '' ? {} : { score: Number(values.score) }),
  }
}

export const toResultDraft = (values: ResultForm, isQualitative: boolean): ResultDraft => ({
  student_enrollment_id: values.student_enrollment_id,
  subject_id: values.subject_id,
  exam_period_id: values.exam_period_id,
  is_absent: values.is_absent,
  ...marksOf(values, isQualitative),
})
