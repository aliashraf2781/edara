import type { StudentTermSubject } from '~/portals/admin/api/school-data-types'
import { fold } from './arabic-fold'

export type InternationalSlotKey = 'arabic' | 'social' | 'history' | 'religion' | 'civics'

export type InternationalSlot = {
  key: InternationalSlotKey
  label: string
  matches: RegExp
}

/** Patterns run against folded subject names. */
const SLOT_MAP: Readonly<Record<InternationalSlotKey, InternationalSlot>> = {
  arabic: { key: 'arabic', label: 'اللغة العربية', matches: /عربي|arabic/i },
  social: { key: 'social', label: 'الدراسات الاجتماعية', matches: /دراسات|اجتماعي|social/i },
  history: { key: 'history', label: 'التاريخ', matches: /تاريخ|history/i },
  religion: {
    key: 'religion',
    label: 'التربية الدينية',
    matches: /دينيه|الدين|(?:^|\s)دين(?:\s|$)|religio/i,
  },
  civics: {
    key: 'civics',
    label: 'التربية الوطنية',
    matches: /وطني|مواطنه|civics|national\s+ed/i,
  },
}

const hasSubjectRecord = (subject: StudentTermSubject) =>
  subject.score != null || subject.qualitative_rating != null || subject.is_absent

function slotKeysFor(
  subjects: readonly StudentTermSubject[],
  gradeLevel?: number,
): readonly InternationalSlotKey[] {
  if (gradeLevel !== undefined) {
    if (gradeLevel <= 3) return ['arabic', 'religion']
    if (gradeLevel <= 8) return ['arabic', 'social', 'religion']
    if (gradeLevel === 10) return ['arabic', 'history', 'religion']
    if (gradeLevel === 11) return ['arabic', 'history', 'religion', 'civics']
  }
  const names = subjects.map((subject) => fold(subject.subject_name))
  if (names.some((name) => SLOT_MAP.civics.matches.test(name))) {
    return ['arabic', 'history', 'religion', 'civics']
  }
  if (names.some((name) => SLOT_MAP.history.matches.test(name))) {
    return ['arabic', 'history', 'religion']
  }
  return ['arabic', 'social', 'religion']
}

/**
 * Picks the international-extract columns for the grade in printed order.
 * Each subject can claim at most one slot, preferring a subject with a grade
 * record (e.g. Islamic vs. Christian religion). Missing slots stay empty.
 */
export const pickInternationalSubjects = (
  subjects: readonly StudentTermSubject[],
  gradeLevel?: number,
) => {
  const usedIds = new Set<string>()
  return slotKeysFor(subjects, gradeLevel).map((key) => {
    const slot = SLOT_MAP[key]
    const candidates = subjects.filter(
      (subject) => !usedIds.has(subject.subject_id) && slot.matches.test(fold(subject.subject_name)),
    )
    const match = candidates.find(hasSubjectRecord) ?? candidates[0] ?? null
    if (match) usedIds.add(match.subject_id)
    return { slot, subject: match }
  })
}
