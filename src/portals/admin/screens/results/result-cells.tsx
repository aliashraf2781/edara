import { qualitativeRatingLabel } from '~/lib/qualitative'
import { Stamp } from '~/ui/stamp'
import type { GradingType } from '~/portals/admin/api/school-data-types'

type MarkSource = {
  grading_type: GradingType
  score: number | null
  max_score: number | null
  qualitative_rating: string | null
  is_absent: boolean
}

export function MarkCell({ value, absentLabel = '—' }: { value: MarkSource; absentLabel?: string }) {
  if (value.is_absent) return <span className="text-muted">{absentLabel}</span>

  if (value.grading_type === 'qualitative') {
    const label = qualitativeRatingLabel(value.qualitative_rating)
    if (label === null) return <span className="text-muted">—</span>
    return <span className="font-sans text-body">{label}</span>
  }

  if (value.score === null) return <span className="text-muted">—</span>

  return (
    <span className="font-mono" dir="ltr">
      {value.score}
      {value.max_score === null ? null : <span className="text-muted"> / {value.max_score}</span>}
    </span>
  )
}

export function VerdictStamp({ passed, labels }: { passed: boolean; labels: { passed: string; failed: string } }) {
  return <Stamp tone={passed ? 'success' : 'danger'}>{passed ? labels.passed : labels.failed}</Stamp>
}
