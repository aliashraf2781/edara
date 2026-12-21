import { useTableParams } from '~/lib/hooks/use-table-params'
import { useDebouncedValue } from '~/lib/hooks/use-debounced-value'
import { ACTOR_MAX_LENGTH, normalizeRange } from '~/portals/admin/api/audit-query'
import type { AuditEventGroup } from '~/portals/admin/api/types'

const DEFAULTS = { tenant: '', category: '', event: '', actor: '', from: '', to: '' } as const

type FilterKey = keyof typeof DEFAULTS

/**
 * URL state for the audit log. Once the event catalogue has loaded, a category
 * or event that is not in it (hand-edited URL, removed in a release) is ignored
 * rather than sent, because the server would answer 422 and hide the whole list.
 */
export function useAuditFilters(groups: readonly AuditEventGroup[] | undefined) {
  const { values, page, setValues, setPage, clear } = useTableParams(DEFAULTS)
  const actor = useDebouncedValue(values.actor.slice(0, ACTOR_MAX_LENGTH))

  const knownCategory = !groups || groups.some((group) => group.category === values.category)
  const category = knownCategory ? values.category : ''
  const eventsInScope = (groups ?? []).filter((group) => category === '' || group.category === category)
  const knownEvent = !groups || eventsInScope.some((group) => group.events.some((item) => item.event === values.event))
  const event = knownEvent ? values.event : ''
  const range = normalizeRange(values.from, values.to)

  const setFilter = (key: FilterKey, value: string) => {
    // An event only belongs to one category: keeping it would match nothing.
    if (key === 'category') setValues({ category: value, event: '' })
    else setValues({ [key]: value })
  }

  const setRange = (from: string, to: string) => setValues({ from, to })

  const isFiltered = [values.tenant, category, event, values.actor, range.from, range.to].some((item) => item !== '')

  return {
    typed: values,
    applied: { tenant: values.tenant, category, event, actor, from: range.from, to: range.to },
    eventsInScope,
    page,
    isFiltered,
    setFilter,
    setRange,
    setPage,
    clear,
  }
}
