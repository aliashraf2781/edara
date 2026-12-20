import type { StudentTermSubject } from '~/portals/admin/api/school-data-types'
import { fold } from './arabic-fold'

type InternationalSlot = {
  key: 'arabic' | 'social' | 'religion'
  label: string
  matches: RegExp
}

/** The three printed columns, in order. Patterns run against folded names. */
const INTERNATIONAL_SLOTS: readonly InternationalSlot[] = [
  { key: 'arabic', label: 'اللغة العربية', matches: /عربي|arabic/i },
  { key: 'social', label: 'الدراسات الاجتماعية', matches: /دراسات|اجتماعي|social/i },
  { key: 'religion', label: 'التربية الدينية', matches: /دينيه|الدين|religio/i },
]

/**
 * Social studies is not taught in grades 1–3, so those grades print only
 * Arabic and religion. Every other grade (or an unread one) gets all three
 * columns; a subject with no record stays empty.
 */
export const pickInternationalSubjects = (
  subjects: readonly StudentTermSubject[],
  gradeLevel?: number,
) =>
  INTERNATIONAL_SLOTS.filter(
    (slot) => !(slot.key === 'social' && gradeLevel !== undefined && gradeLevel <= 3),
  ).map((slot) => ({
    slot,
    subject: subjects.find((subject) => slot.matches.test(fold(subject.subject_name))) ?? null,
  }))

const NON_FORMATIVE_PATTERNS: readonly RegExp[] = [
  /عربي|arabic/i,
  /انجليز|english/i,
  /لغه.*(?:ثانيه|تانيه)|الثانيه|التانيه|فرنسي|فرنساوي|الماني|second\s+language|french|german/i,
  /رياضيات|حساب|math/i,
  /دينيه|الدين|religio/i,
  /مستوي|رفيع|level/i,
  /دراسات|اجتماعي|social/i,
  /علوم|science/i,
  /\bi\.?c\.?t\.?\b|تكنولوجيا/i,
]

export const isNonFormativeSubject = (name: string): boolean => {
  const folded = fold(name)
  return NON_FORMATIVE_PATTERNS.some((pattern) => pattern.test(folded))
}
