import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { FilterChip } from '~/ui/chip'
import { SearchInput } from '~/ui/search-input'
import { Select, type SelectOption } from '~/ui/select'
import { USER_SORTS, USER_STATUSES } from '~/portals/admin/api/user-query'
import type { UserStatus } from '~/portals/admin/api/types'
import { globalUsersText } from './users.i18n'

type UserFilterKey = 'search' | 'status' | 'role' | 'sort'

interface UsersToolbarProps {
  values: Record<UserFilterKey, string>
  /** The status filter after validation: a hand-edited URL value would 422. */
  status: UserStatus | ''
  roleOptions: readonly SelectOption[]
  canClear: boolean
  onChange: (key: UserFilterKey, value: string) => void
  onClear: () => void
}

export function UsersToolbar({ values, status, roleOptions, canClear, onChange, onClear }: UsersToolbarProps) {
  const text = useDict(globalUsersText)
  // A role in the URL that is no longer offered (deleted) must still be removable.
  const roleLabel = roleOptions.find((option) => option.value === values.role)?.label ?? values.role

  return (
    <div className="flex flex-wrap items-center gap-3">
      <SearchInput
        label={text.searchLabel}
        value={values.search}
        onChange={(event) => onChange('search', event.target.value)}
      />
      <Select
        aria-label={text.filters.status}
        value={status}
        onChange={(event) => onChange('status', event.target.value)}
        placeholder={text.filters.anyStatus}
        options={USER_STATUSES.map((value) => ({ value, label: text.statuses[value] }))}
      />
      <Select
        aria-label={text.filters.role}
        value={values.role}
        onChange={(event) => onChange('role', event.target.value)}
        placeholder={text.filters.anyRole}
        options={roleOptions}
      />
      <Select
        aria-label={text.filters.sort}
        value={values.sort}
        onChange={(event) => onChange('sort', event.target.value)}
        options={USER_SORTS.map((value) => ({ value, label: text.sorts[value] ?? value }))}
      />

      {status === '' ? null : (
        <FilterChip
          label={text.filters.status}
          value={text.statuses[status]}
          onRemove={() => onChange('status', '')}
          removeLabel={text.filters.remove}
        />
      )}
      {values.role === '' ? null : (
        <FilterChip
          label={text.filters.role}
          value={roleLabel}
          onRemove={() => onChange('role', '')}
          removeLabel={text.filters.remove}
        />
      )}
      {canClear ? (
        <Button variant="ghost" onClick={onClear}>
          {text.filters.clear}
        </Button>
      ) : null}
    </div>
  )
}
