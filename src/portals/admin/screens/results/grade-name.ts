import { fold } from './arabic-fold'

/** Word inside «الصف … الابتدائي», by position within the stage. */
export const WITHIN_STAGE_ORDINAL: Readonly<Record<number, string>> = {
  1: 'الأول',
  2: 'الثاني',
  3: 'الثالث',
  4: 'الرابع',
  5: 'الخامس',
  6: 'السادس',
}

/**
 * 1–6 ابتدائي · 7–9 اعدادي · 10–12 ثانوي, read off a name such as
 * «الصف الثاني الاعدادي». Undefined when the name does not say both.
 */
export function gradeLevelFromName(name: string | null | undefined): number | undefined {
  if (!name) return undefined
  const text = fold(name)

  const found = Object.entries(WITHIN_STAGE_ORDINAL).find(([, word]) => text.includes(fold(word)))
  if (!found) return undefined
  const ordinal = Number(found[0])

  if (text.includes('ابتدا')) return ordinal
  if (text.includes('اعداد')) return ordinal <= 3 ? ordinal + 6 : undefined
  if (text.includes('ثانوي')) return ordinal <= 3 ? ordinal + 9 : undefined
  return undefined
}
