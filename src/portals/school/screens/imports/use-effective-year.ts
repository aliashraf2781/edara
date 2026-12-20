import { useAcademicList } from '~/portals/school/api/academics'
import type { AcademicYear } from '~/portals/school/api/types'

/**
 * The sheet named no year and the school has none marked current, so the
 * server asked for one. Until the operator picks, the school's current year
 * (or its only year) is the selection, so they can just press upload again.
 */
export function useEffectiveYearId(pickedId: string, isNeeded: boolean) {
  const years = useAcademicList<AcademicYear>('academic-years', {}).data ?? []
  const fallback = years.find((year) => year.is_current) ?? (years.length === 1 ? years[0] : undefined)

  if (pickedId !== '') return pickedId
  return isNeeded ? (fallback?.id ?? '') : ''
}
