/**
 * The Grades 4–6 curriculum. The subject list is the one printed on
 * `src/templates/grades(4-5-6).html` — the XLSX template, the import parser,
 * the report figures and the printed extract all read this file, so the
 * four stay in step by construction.
 */

import { SUBJECT_BLUEPRINT, type SubjectGroup } from './curriculum-blueprint'

export type { SubjectGroup }

type GradeLevel = 4 | 5 | 6

type MockGrade = {
  id: string
  code: string
  name: string
  level: GradeLevel
  /** The ordinal used inside subject names: مستوى رابع / خامس / سادس. */
  ordinal: string
}

const EDUCATIONAL_STAGE = {
  id: 'stage-primary',
  code: 'PRIM',
  name: 'المرحلة الابتدائية',
  sort_order: 1,
}

const GRADES: readonly MockGrade[] = [
  { id: 'grade-4', code: 'G4', name: 'الصف الرابع الابتدائي', level: 4, ordinal: 'رابع' },
  { id: 'grade-5', code: 'G5', name: 'الصف الخامس الابتدائي', level: 5, ordinal: 'خامس' },
  { id: 'grade-6', code: 'G6', name: 'الصف السادس الابتدائي', level: 6, ordinal: 'سادس' },
]

export const gradeById = (id: string) => GRADES.find((grade) => grade.id === id) ?? null

/** The two terms an operator picks between before uploading a sheet. */
type MockTerm = { id: string; code: string; name: string; term: 1 | 2 }

const TERMS: readonly MockTerm[] = [
  { id: 'term-1', code: 'T1', name: 'الترم الأول', term: 1 },
  { id: 'term-2', code: 'T2', name: 'الترم الثاني', term: 2 },
]

export const termById = (id: string) => TERMS.find((term) => term.id === id) ?? null

export type CurriculumSubject = {
  id: string
  grade_id: string
  educational_stage_id: string
  code: string
  name: string
  grading_type: 'numeric' | 'qualitative'
  max_score: number | null
  pass_score: number | null
  group: SubjectGroup
}

const subjectCache = new Map<string, CurriculumSubject[]>()

/** The 13 subjects of one grade, in printed order. */
export function subjectsForGrade(gradeId: string): CurriculumSubject[] {
  const cached = subjectCache.get(gradeId)
  if (cached) return cached

  const grade = gradeById(gradeId)
  if (!grade) return []

  const rows = SUBJECT_BLUEPRINT.map((blueprint) => ({
    id: `${gradeId}.${blueprint.key}`,
    grade_id: gradeId,
    educational_stage_id: EDUCATIONAL_STAGE.id,
    code: `${grade.code}-${blueprint.key.toUpperCase()}`,
    name: blueprint.name(grade.ordinal),
    grading_type: blueprint.grading_type,
    max_score: blueprint.max_score,
    pass_score: blueprint.pass_score,
    group: blueprint.group,
  }))

  subjectCache.set(gradeId, rows)
  return rows
}

export const allSubjects = (): CurriculumSubject[] => GRADES.flatMap((grade) => subjectsForGrade(grade.id))
