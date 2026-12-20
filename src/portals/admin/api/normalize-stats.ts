import type { GradeStat, SchoolStats, SubjectStat } from './school-data-types'

const firstArray = (...candidates: unknown[]): unknown[] =>
  candidates.find((value): value is unknown[] => Array.isArray(value)) ?? []

/** Laravel may send either camelCase or snake_case for the aggregate fields. */
export function normalizeSchoolStats(raw: unknown): SchoolStats {
  const row = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  return {
    code: String(row.code ?? ''),
    name: String(row.name ?? ''),
    students: Number(row.students ?? 0),
    results: Number(row.results ?? 0),
    passed: Number(row.passed ?? 0),
    passRate: Number(row.passRate ?? row.pass_rate ?? 0),
    average: Number(row.average ?? 0),
    byGrade: firstArray(row.byGrade, row.by_grade) as GradeStat[],
    bySubject: firstArray(row.bySubject, row.by_subject) as SubjectStat[],
  }
}
