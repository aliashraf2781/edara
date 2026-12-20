import { qualitativeRatingLabel } from '~/lib/qualitative'
import type { Result } from '~/portals/school/api/types'

type MarkLabels = {
  absent: string
  none: string
}

export function markLabel(row: Result, labels: MarkLabels): string {
  if (row.is_absent) return labels.absent

  if (row.grading_type === 'qualitative') {
    return qualitativeRatingLabel(row.qualitative_rating) ?? labels.none
  }

  if (row.score === null) return labels.none
  return `${row.score} / ${row.max_score ?? 100}`
}
