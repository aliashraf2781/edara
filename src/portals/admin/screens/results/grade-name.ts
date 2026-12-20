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

const ORDINAL_PATTERNS: readonly [number, RegExp][] = [
  [1, /اول|(?<![\d١-٩])[1١](?![\d٠-٩])/],
  [2, /ثاني|تاني|(?<![\d١-٩])[2٢](?![\d٠-٩])/],
  [3, /ثالث|تالت|(?<![\d١-٩])[3٣](?![\d٠-٩])/],
  [4, /رابع|(?<![\d١-٩])[4٤](?![\d٠-٩])/],
  [5, /خامس|(?<![\d١-٩])[5٥](?![\d٠-٩])/],
  [6, /سادس|(?<![\d١-٩])[6٦](?![\d٠-٩])/],
]

/**
 * 1–6 ابتدائي · 7–9 اعدادي · 10–12 ثانوي, read off a name such as
 * «الصف الثاني الاعدادي» or «تانية ثانوي». Undefined when the name does not say both.
 */
export function gradeLevelFromName(name: string | null | undefined): number | undefined {
  if (!name) return undefined
  const text = fold(name)

  const found = ORDINAL_PATTERNS.find(([, pattern]) => pattern.test(text))
  if (!found) return undefined
  const ordinal = found[0]

  if (text.includes('ابتدا')) return ordinal
  if (text.includes('اعداد')) return ordinal <= 3 ? ordinal + 6 : undefined
  if (text.includes('ثانوي')) return ordinal <= 3 ? ordinal + 9 : undefined
  return undefined
}

export type SecondaryTrack = 'علمي علوم' | 'علمي رياضة' | 'علمي' | 'أدبي'

const SECOND_SECONDARY_LEVEL = 11

const validLevel = (level: number | null | undefined): number | undefined =>
  level != null && level >= 1 && level <= 12 ? level : undefined

export function resolveGradeLevel(input: {
  gradeLevel?: number | null
  referenceLevel?: number | null
  gradeName?: string | null
  referenceName?: string | null
}): number | undefined {
  return (
    validLevel(input.gradeLevel) ??
    validLevel(input.referenceLevel) ??
    gradeLevelFromName(input.gradeName) ??
    gradeLevelFromName(input.referenceName)
  )
}

export function secondaryTrackFromName(name: string | null | undefined): SecondaryTrack | undefined {
  if (!name) return undefined
  const text = fold(name)
  if (text.includes('علمي')) {
    if (text.includes('علوم')) return 'علمي علوم'
    if (text.includes('رياض')) return 'علمي رياضة'
    return 'علمي'
  }
  if (text.includes('ادبي')) return 'أدبي'
  return undefined
}

export function resolveGradeTrack(input: {
  gradeLevel?: number | null
  gradeName?: string | null
  referenceName?: string | null
  classroomName?: string | null
}): SecondaryTrack | undefined {
  if (input.gradeLevel !== SECOND_SECONDARY_LEVEL) return undefined
  return (
    secondaryTrackFromName(input.gradeName) ??
    secondaryTrackFromName(input.referenceName) ??
    secondaryTrackFromName(input.classroomName)
  )
}
