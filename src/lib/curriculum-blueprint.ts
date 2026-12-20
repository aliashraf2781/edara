/** The 13 subjects printed on the official form, in printed order. */

/**
 * Column groups as they are printed across the top of the official extract.
 * `blank` is the fourth group, which the form leaves unlabelled.
 */
export type SubjectGroup = 'pass_fail' | 'formative' | 'attendance' | 'blank'

export type SubjectBlueprint = {
  /** Stable across grades: `arabic`, and per grade `grade-4.arabic`. */
  key: string
  name: (ordinal: string) => string
  grading_type: 'numeric' | 'qualitative'
  max_score: number | null
  pass_score: number | null
  group: SubjectGroup
}

/** Nine graded subjects, then four pass/fail ones — the printed order. */
export const SUBJECT_BLUEPRINT: readonly SubjectBlueprint[] = [
  { key: 'arabic', name: () => 'اللغة العربية', grading_type: 'numeric', max_score: 100, pass_score: 50, group: 'pass_fail' },
  { key: 'math', name: () => 'الرياضيات', grading_type: 'numeric', max_score: 100, pass_score: 50, group: 'pass_fail' },
  { key: 'social', name: () => 'الدراسات الاجتماعية', grading_type: 'numeric', max_score: 100, pass_score: 50, group: 'pass_fail' },
  { key: 'science', name: () => 'العلوم', grading_type: 'numeric', max_score: 100, pass_score: 50, group: 'formative' },
  { key: 'english', name: () => 'اللغة الانجليزية', grading_type: 'numeric', max_score: 100, pass_score: 50, group: 'attendance' },
  { key: 'ict', name: () => 'تكنولوجيا المعلومات والاتصالات', grading_type: 'numeric', max_score: 100, pass_score: 50, group: 'attendance' },
  // The one graded subject whose pass mark is 70, not 50.
  { key: 'international', name: () => 'التربية الدولية', grading_type: 'numeric', max_score: 100, pass_score: 70, group: 'attendance' },
  { key: 'level-1', name: (ordinal) => `مستوى ${ordinal} (١)`, grading_type: 'numeric', max_score: 100, pass_score: 50, group: 'attendance' },
  { key: 'level-2', name: (ordinal) => `مستوى ${ordinal} (٢)`, grading_type: 'numeric', max_score: 100, pass_score: 50, group: 'attendance' },
  { key: 'tokatsu', name: () => 'توكاتسو', grading_type: 'qualitative', max_score: null, pass_score: null, group: 'blank' },
  { key: 'pe', name: () => 'التربية البدنية والصحية', grading_type: 'qualitative', max_score: null, pass_score: null, group: 'blank' },
  { key: 'art', name: () => 'التربية الفنية', grading_type: 'qualitative', max_score: null, pass_score: null, group: 'blank' },
  { key: 'music', name: () => 'التربية العقلية و الموسيقية', grading_type: 'qualitative', max_score: null, pass_score: null, group: 'blank' },
]
