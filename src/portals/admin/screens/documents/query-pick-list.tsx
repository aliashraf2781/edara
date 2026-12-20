import type { UseQueryResult } from '@tanstack/react-query'
import type { Paginated } from '~/lib/api/envelope'
import { useDict } from '~/lib/i18n/use-dict'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { Spinner } from '~/ui/spinner'
import { adminText } from '~/portals/admin/admin.i18n'

interface Pickable {
  id: string
  name: string
}

interface QueryPickListProps<T extends Pickable> {
  query: UseQueryResult<Paginated<T>>
  codeOf: (row: T) => string
  onPick: (row: T) => void
  emptyTitle: string
  emptyBody: string
}

/** The loading / error / empty / list states of a pick-one search result. */
export function QueryPickList<T extends Pickable>({ query, codeOf, onPick, emptyTitle, emptyBody }: QueryPickListProps<T>) {
  const shell = useDict(adminText)

  if (query.isError) {
    return <ErrorState error={query.error} onRetry={() => void query.refetch()} labels={shell.error} />
  }
  if (query.isPending) return <Spinner className="text-accent" label={shell.guard.loading} />
  if (query.data.data.length === 0) return <EmptyState title={emptyTitle} description={emptyBody} />

  return (
    <ul className="flex flex-col divide-y divide-line rounded-control border border-line">
      {query.data.data.map((row) => (
        <li key={row.id}>
          <button
            type="button"
            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start transition-colors duration-150 ease-out hover:bg-sunken"
            onClick={() => onPick(row)}
          >
            <span className="font-medium text-ink">{row.name}</span>
            <span className="font-mono text-small text-muted" dir="ltr">
              {codeOf(row)}
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
