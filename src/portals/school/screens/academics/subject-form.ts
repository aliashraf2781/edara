import { z } from 'zod'
import type { ValidationText } from '~/lib/forms/validation.i18n'
import type { GradingType, Subject } from '~/portals/school/api/types'

export const GRADING_TYPES: readonly GradingType[] = ['numeric', 'qualitative']

export const SUBJECT_FORM_FIELDS = [
  'grade_id',
  'educational_stage_id',
  'name',
  'grading_type',
  'max_score',
  'pass_score',
] as const

export type SubjectFormValues = {
  grade_id: string
  educational_stage_id: string
  name: string
  grading_type: GradingType
  max_score: number
  pass_score: number
}

export const SUBJECT_DEFAULTS: SubjectFormValues = {
  grade_id: '',
  educational_stage_id: '',
  name: '',
  grading_type: 'numeric',
  max_score: 100,
  pass_score: 50,
}

export const makeSubjectSchema = (v: ValidationText): z.ZodType<SubjectFormValues> =>
  z
    .object({
      // A subject with no grade isn't offered anywhere — every row here is
      // really "this subject, as offered in this grade", so a grade is required.
      grade_id: z.string().trim().min(1, v.required),
      educational_stage_id: z.string(),
      name: z.string().trim().min(1, v.required),
      grading_type: z.enum(GRADING_TYPES as [GradingType, ...GradingType[]]),
      max_score: z.coerce.number().min(0),
      pass_score: z.coerce.number().min(0, v.notNegative),
    })
    // Numeric subjects need a real maximum; qualitative ones ignore both fields.
    .refine((values) => values.grading_type !== 'numeric' || values.max_score >= 1, {
      path: ['max_score'],
      message: v.required,
    })
    // A pass mark above the maximum can never be reached.
    .refine((values) => values.grading_type !== 'numeric' || values.pass_score <= values.max_score, {
      path: ['pass_score'],
      message: v.scoreRange,
    })

export const subjectToForm = (row: Subject): SubjectFormValues => ({
  grade_id: row.grade_id,
  educational_stage_id: row.educational_stage_id ?? '',
  name: row.name,
  grading_type: row.grading_type,
  max_score: row.max_score ?? 0,
  pass_score: row.pass_score ?? 0,
})

/** The server stores null for both scores on a qualitative subject. */
export const toSubjectPayload = (values: SubjectFormValues) =>
  values.grading_type === 'qualitative' ? { ...values, max_score: null, pass_score: null } : values
