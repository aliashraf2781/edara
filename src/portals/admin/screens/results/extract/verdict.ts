import { QUALITATIVE_RATING_LABEL } from '~/lib/qualitative'
import type { StudentTermSubject } from '~/portals/admin/api/school-data-types'
import { toArabicDigits } from '../arabic-digits'

type RatingBand = 'exceeds_expectations' | 'meets_expectations' | 'sometimes_meets_expectations' | 'below_expectations'

export type VerdictLabels = { absentMark: string; passed: string; failed: string }

const COLOR_LABEL: Record<RatingBand, string> = {
  exceeds_expectations: 'ازرق',
  meets_expectations: 'اخضر',
  sometimes_meets_expectations: 'اصفر',
  below_expectations: 'احمر',
}

const EXCEEDS_PERCENT = 85
const MEETS_PERCENT = 65
const SOMETIMES_PERCENT = 50

function bandFromScore(score: number, maxScore: number | null): RatingBand {
  const percent = maxScore !== null && maxScore > 0 ? (score / maxScore) * 100 : score
  if (percent >= EXCEEDS_PERCENT) return 'exceeds_expectations'
  if (percent >= MEETS_PERCENT) return 'meets_expectations'
  if (percent >= SOMETIMES_PERCENT) return 'sometimes_meets_expectations'
  return 'below_expectations'
}

const lookupRating = (labels: Record<string, string>, rating: string) => labels[rating] ?? rating

function scoreFirstLabel(labels: Record<string, string>, subject: StudentTermSubject): string | null {
  if (subject.score != null) return labels[bandFromScore(subject.score, subject.max_score)] ?? null
  if (subject.qualitative_rating) return lookupRating(labels, subject.qualitative_rating)
  return null
}

function ratingFirstLabel(labels: Record<string, string>, subject: StudentTermSubject): string | null {
  if (subject.qualitative_rating) return lookupRating(labels, subject.qualitative_rating)
  if (subject.score != null) return labels[bandFromScore(subject.score, subject.max_score)] ?? null
  return null
}

export function subjectVerdict(
  subject: StudentTermSubject,
  labels: VerdictLabels,
  markShown = false,
): string {
  if (subject.is_absent) return labels.absentMark

  const passOrFail = subject.passed ? labels.passed : labels.failed
  switch (subject.verdict_mode) {
    case 'expectations':
      return ratingFirstLabel(QUALITATIVE_RATING_LABEL, subject) ?? ''
    case 'color':
      return scoreFirstLabel(COLOR_LABEL, subject) ?? ''
    case 'pass_fail':
      return passOrFail
    case 'numeric':
      if (markShown) return subject.score != null || subject.qualitative_rating ? passOrFail : ''
      return subject.score != null ? toArabicDigits(subject.score) : ''
    default:
      return subject.score != null || subject.qualitative_rating ? passOrFail : ''
  }
}
