import type { SchoolStats } from '~/portals/admin/api/school-data-types'

export const OVERVIEW_PAGE_SIZE = 10

/**
 * Cross-school overview has no single school's reference to pull terms from.
 * The insights endpoint matches terms by label, so these fixed names are enough.
 */
export const PLATFORM_TERMS = [
  { value: 'الترم الأول', label: 'الترم الأول' },
  { value: 'الترم الثاني', label: 'الترم الثاني' },
] as const

export const sortByPassRate = (rows: readonly SchoolStats[]) =>
  [...rows].sort((a, b) => b.passRate - a.passRate)

export function filterByNameOrCode(rows: readonly SchoolStats[], search: string) {
  const query = search.trim().toLowerCase()
  if (query === '') return rows
  return rows.filter((row) => row.name.toLowerCase().includes(query) || row.code.toLowerCase().includes(query))
}

/** A stale `?page=` past the end is clamped, so the table never strands the user on an empty page. */
export function pageOf<T>(rows: readonly T[], page: number) {
  const lastPage = Math.max(1, Math.ceil(rows.length / OVERVIEW_PAGE_SIZE))
  const currentPage = Math.min(page, lastPage)
  const start = (currentPage - 1) * OVERVIEW_PAGE_SIZE
  return { rows: rows.slice(start, start + OVERVIEW_PAGE_SIZE), currentPage, lastPage }
}

export function platformTotals(rows: readonly SchoolStats[]) {
  const students = rows.reduce((sum, row) => sum + row.students, 0)
  const results = rows.reduce((sum, row) => sum + row.results, 0)
  const passed = rows.reduce((sum, row) => sum + row.passed, 0)
  // Each school's average covers its own marks, so the platform figure is
  // weighted by how many marks each school contributed.
  const weighted = rows.reduce((sum, row) => sum + row.average * row.results, 0)
  return { students, results, passed, average: results === 0 ? 0 : weighted / results }
}
