import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { FilterChip } from '~/ui/chip'
import { DateRangePicker } from '~/ui/date-range-picker'
import { Icon } from '~/ui/icon'
import { SearchInput } from '~/ui/search-input'
import { Select, type SelectOption } from '~/ui/select'
import { ACTOR_MAX_LENGTH } from '~/portals/admin/api/audit-query'
import { auditText } from './audit.i18n'
import type { useAuditFilters } from './use-audit-filters'

type Filters = ReturnType<typeof useAuditFilters>

interface AuditToolbarProps {
  filters: Filters
  schoolOptions: readonly SelectOption[]
  categoryOptions: readonly SelectOption[]
  eventOptions: readonly SelectOption[]
}

/** A value in the URL that is no longer offered must still be removable and readable. */
const withCurrent = (options: readonly SelectOption[], current: string): readonly SelectOption[] =>
  current === '' || options.some((option) => option.value === current)
    ? options
    : [...options, { value: current, label: current }]

const labelOf = (options: readonly SelectOption[], value: string) =>
  options.find((option) => option.value === value)?.label ?? value

interface ActiveChipsRowProps {
  filters: Filters
  schools: readonly SelectOption[]
  categoryOptions: readonly SelectOption[]
  events: readonly SelectOption[]
}

function ActiveChipsRow({ filters, schools, categoryOptions, events }: ActiveChipsRowProps) {
  const text = useDict(auditText)
  const { applied, setFilter, clear } = filters

  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-line/60 pt-3">
      {applied.tenant === '' ? null : (
        <FilterChip
          label={text.filters.school}
          value={labelOf(schools, applied.tenant)}
          onRemove={() => setFilter('tenant', '')}
          removeLabel={text.filters.remove}
        />
      )}
      {applied.category === '' ? null : (
        <FilterChip
          label={text.filters.category}
          value={labelOf(categoryOptions, applied.category)}
          onRemove={() => setFilter('category', '')}
          removeLabel={text.filters.remove}
        />
      )}
      {applied.event === '' ? null : (
        <FilterChip
          label={text.filters.event}
          value={labelOf(events, applied.event)}
          onRemove={() => setFilter('event', '')}
          removeLabel={text.filters.remove}
        />
      )}
      <Button variant="ghost" size="sm" onClick={clear} className="ms-auto text-muted hover:text-ink">
        <Icon name="close" className="size-4" />
        {text.filters.clear}
      </Button>
    </div>
  )
}

export function AuditToolbar({ filters, schoolOptions, categoryOptions, eventOptions }: AuditToolbarProps) {
  const text = useDict(auditText)
  const { typed, applied, setFilter, setRange, isFiltered } = filters
  const schools = withCurrent(schoolOptions, applied.tenant)
  const events = withCurrent(eventOptions, applied.event)

  return (
    <div className="flex flex-col gap-3 rounded-card bg-surface p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-7">
          <SearchInput
            label={text.filters.actor}
            value={typed.actor}
            maxLength={ACTOR_MAX_LENGTH}
            onChange={(event) => setFilter('actor', event.target.value)}
            className="sm:min-w-0"
          />
        </div>
        <div className="sm:col-span-2 lg:col-span-5">
          <label htmlFor="audit-dates" className="sr-only">
            {text.filters.dates}
          </label>
          <DateRangePicker
            id="audit-dates"
            startValue={applied.from}
            endValue={applied.to}
            onRangeChange={setRange}
          />
        </div>
        <div className="lg:col-span-4">
          <Select
            aria-label={text.filters.school}
            value={applied.tenant}
            onChange={(event) => setFilter('tenant', event.target.value)}
            placeholder={text.filters.anySchool}
            options={schools}
          />
        </div>
        <div className="lg:col-span-4">
          <Select
            aria-label={text.filters.category}
            value={applied.category}
            onChange={(event) => setFilter('category', event.target.value)}
            placeholder={text.filters.anyCategory}
            options={categoryOptions}
          />
        </div>
        <div className="sm:col-span-2 lg:col-span-4">
          <Select
            aria-label={text.filters.event}
            value={applied.event}
            onChange={(event) => setFilter('event', event.target.value)}
            placeholder={text.filters.anyEvent}
            options={events}
          />
        </div>
      </div>

      {isFiltered ? (
        <ActiveChipsRow
          filters={filters}
          schools={schools}
          categoryOptions={categoryOptions}
          events={events}
        />
      ) : null}
    </div>
  )
}
