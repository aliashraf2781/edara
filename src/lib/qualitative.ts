export const VERDICT_MODES = ['expectations', 'color', 'pass_fail', 'numeric'] as const
export type VerdictMode = (typeof VERDICT_MODES)[number]

export const PASSED_LABEL = 'اجتياز'
export const FAILED_LABEL = 'لم يجتز'

export const QUALITATIVE_RATING_LABEL: Record<string, string> = {
  exceeds_expectations: 'يفوق التوقعات',
  meets_expectations: 'يلبي التوقعات',
  sometimes_meets_expectations: 'يلبي التوقعات أحيانًا',
  below_expectations: 'أقل من المتوقع',
}

export const qualitativeRatingLabel = (rating: string | null): string | null =>
  rating === null ? null : (QUALITATIVE_RATING_LABEL[rating] ?? rating)
