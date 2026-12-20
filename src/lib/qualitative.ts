export const PASSED_LABEL = 'اجتياز'
export const FAILED_LABEL = 'لم يجتز'

export const isQualitativePass = (rating: string | null) =>
  rating !== null && rating !== 'below_expectations'
