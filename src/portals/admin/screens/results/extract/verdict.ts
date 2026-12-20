import type { StudentTermSubject } from '~/portals/admin/api/school-data-types'
import { isNonFormativeSubject } from '../subject-slots'

type RatingBand =
  | 'exceeds_expectations'
  | 'meets_expectations'
  | 'sometimes_meets_expectations'
  | 'below_expectations'

export type VerdictLabels = { absentMark: string; passed: string; failed: string }

const PRIMARY_LOWER_LABEL: Record<RatingBand, string> = {
  exceeds_expectations: 'يفوق التوقعات',
  meets_expectations: 'يلبي التوقعات',
  sometimes_meets_expectations: 'يلبي التوقعات احيانا',
  below_expectations: 'اقل من المتوقع',
}

const PRIMARY_UPPER_LABEL: Record<RatingBand, string> = {
  exceeds_expectations: 'ازرق',
  meets_expectations: 'اخضر',
  sometimes_meets_expectations: 'اصفر',
  below_expectations: 'احمر',
}

const EXCEEDS_PERCENT = 85
const MEETS_PERCENT = 65
const SOMETIMES_PERCENT = 50
const FULL_PERCENT = 100

function bandFromScore(score: number, maxScore: number | null): RatingBand {
  const percent = maxScore !== null && maxScore > 0 ? (score / maxScore) * FULL_PERCENT : score
  if (percent >= EXCEEDS_PERCENT) return 'exceeds_expectations'
  if (percent >= MEETS_PERCENT) return 'meets_expectations'
  if (percent >= SOMETIMES_PERCENT) return 'sometimes_meets_expectations'
  return 'below_expectations'
}

function lookupRating(labels: Record<RatingBand, string>, rating: string): string {
  return rating in labels ? labels[rating as RatingBand] : rating
}

function bandLabel(labels: Record<RatingBand, string>, subject: StudentTermSubject): string | null {
  if (subject.score != null) return labels[bandFromScore(subject.score, subject.max_score)]
  if (subject.qualitative_rating) return lookupRating(labels, subject.qualitative_rating)
  return null
}

function ratingFirstLabel(labels: Record<RatingBand, string>, subject: StudentTermSubject): string | null {
  if (subject.qualitative_rating) return lookupRating(labels, subject.qualitative_rating)
  if (subject.score != null) return labels[bandFromScore(subject.score, subject.max_score)]
  return null
}

export const isLowerPrimary = (gradeLevel: number | undefined) => gradeLevel === 1 || gradeLevel === 2
export const isUpperPrimary = (gradeLevel: number | undefined) =>
  gradeLevel !== undefined && gradeLevel >= 3 && gradeLevel <= 6

function isFormative(subject: StudentTermSubject, gradeLevel: number | undefined) {
  if (isNonFormativeSubject(subject.subject_name)) return false
  return subject.print_group === 'formative' || isUpperPrimary(gradeLevel)
}

export function subjectVerdict(
  subject: StudentTermSubject,
  gradeLevel: number | undefined,
  labels: VerdictLabels,
): string {
  const passOrFail = subject.passed ? labels.passed : labels.failed
  if (subject.is_absent) return labels.absentMark
  if (isFormative(subject, gradeLevel)) return passOrFail
  if (isUpperPrimary(gradeLevel)) {
    const label = bandLabel(PRIMARY_UPPER_LABEL, subject)
    if (label !== null) return label
  }
  if (isLowerPrimary(gradeLevel)) {
    const label = ratingFirstLabel(PRIMARY_LOWER_LABEL, subject)
    if (label !== null) return label
  }
  if (subject.qualitative_rating) return lookupRating(PRIMARY_LOWER_LABEL, subject.qualitative_rating)
  return passOrFail
}
