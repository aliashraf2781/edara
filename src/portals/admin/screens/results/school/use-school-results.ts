import { useDebouncedValue } from '~/lib/hooks/use-debounced-value'
import { useTableParams } from '~/lib/hooks/use-table-params'
import { useAdminReference, useSchoolStats } from '~/portals/admin/api/insights'
import { useSchoolStudents } from '~/portals/admin/api/school-students'
import { narrowFilters } from '../filters'
import { stageFigures } from './stage-figures'

const PER_PAGE = 25
const DEFAULTS = { term: '', stage: '', grade: '', search: '' } as const

export function useSchoolResults(code: string, allowed: boolean) {
  const { values, page, setValue, setPage, clear } = useTableParams(DEFAULTS)
  const search = useDebouncedValue(values.search)
  const reference = useAdminReference(code)
  // Stats are term-scoped — without a term the API returns empty aggregates,
  // so the school's first term stands in until one is picked.
  const termId = values.term !== '' ? values.term : (reference.data?.terms[0]?.id ?? '')
  const filters = narrowFilters(reference.data, { ...values, term: termId, classroom: '', subject: '' })

  const stats = useSchoolStats(code, filters.term, allowed)
  const students = useSchoolStudents(
    code,
    { page, perPage: PER_PAGE, search, stage: filters.stage, gradeId: filters.grade },
    allowed,
  )

  return {
    reference: reference.data,
    filters,
    stats,
    figures: stats.data ? stageFigures(stats.data, reference.data, filters.stage) : undefined,
    students,
    hasFilters: Object.values(values).some((value) => value !== ''),
    setValue,
    setPage,
    clear,
  }
}
