import { FAILED_LABEL, PASSED_LABEL } from '~/lib/qualitative'
import type { CurriculumSubject } from '~/lib/curriculum'

/** Deterministic per student + subject, so two downloads agree. */
export function sampleValue(subject: CurriculumSubject, seed: string): string | number {
  let hash = 2166136261
  const key = `${seed}:${subject.id}`
  for (let index = 0; index < key.length; index += 1) {
    hash ^= key.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  const unit = (hash >>> 0) / 4294967296

  if (subject.grading_type === 'qualitative') {
    return unit < 0.975 ? PASSED_LABEL : FAILED_LABEL
  }

  const pass = subject.pass_score ?? 50
  const max = subject.max_score ?? 100
  return unit < 0.975
    ? pass + (Math.floor(unit * (max - pass + 1)) % (max - pass + 1))
    : Math.round(pass * 0.5) + Math.floor(unit * 10)
}
