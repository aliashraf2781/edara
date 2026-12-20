import { useState, type KeyboardEvent, type ReactNode } from 'react'
import { useLocale } from '~/lib/i18n/locale-context'
import { cn } from './cn'
import { Icon } from './icon'
import { nextSort, sortRows, type SortState, type SortValue } from './table-sort'

export interface Column<T> {
  key: string
  header: string
  numeric?: boolean
  headClassName?: string
  sortValue?: (row: T) => SortValue
  cell: (row: T) => ReactNode
}

interface DataTableProps<T> {
  caption: string
  columns: readonly Column<T>[]
  rows: readonly T[]
  rowKey: (row: T) => string
  onRowActivate?: (row: T) => void
  isLoading?: boolean
  tall?: boolean
  maxHeightClass?: string
  empty?: ReactNode
}

const SKELETON_ROWS = [0, 1, 2, 3, 4]

function sortStateFor(sort: SortState | null, key: string, sortable: boolean) {
  if (!sortable) return undefined
  if (sort?.key !== key) return 'none'
  return sort.direction === 'asc' ? 'ascending' : 'descending'
}

export function DataTable<T>({
  caption,
  columns,
  rows,
  rowKey,
  onRowActivate,
  isLoading = false,
  tall = false,
  maxHeightClass,
  empty,
}: DataTableProps<T>) {
  const { locale } = useLocale()
  const [sort, setSort] = useState<SortState | null>(null)

  if (!isLoading && rows.length === 0 && empty) return <>{empty}</>

  const sortedColumn = sort ? columns.find((col) => col.key === sort.key) : undefined
  const displayed = sortRows(rows, sort, sortedColumn?.sortValue, locale)

  const activate = (row: T) => (event: KeyboardEvent<HTMLTableRowElement>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    onRowActivate?.(row)
  }

  return (
    <div className={cn('overflow-x-auto rounded-card bg-surface', maxHeightClass && 'overflow-y-auto', maxHeightClass)}>
      <table className="w-full border-collapse text-small sm:text-body">
        <caption className="sr-only">{caption}</caption>
        <thead className="sticky top-0 z-10 bg-sunken/95">
          <tr className="border-b border-line">
            {columns.map((column) => {
              const active = sort?.key === column.key
              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={sortStateFor(sort, column.key, Boolean(column.sortValue))}
                  className={cn(
                    'label-micro h-12 px-4 whitespace-nowrap',
                    column.numeric ? 'text-end' : 'text-start',
                    column.headClassName,
                  )}
                >
                  {column.sortValue ? (
                    <button
                      type="button"
                      onClick={() => setSort((curr) => nextSort(curr, column.key))}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-control py-1 transition-colors duration-120 ease-out hover:text-ink',
                        column.numeric && 'flex-row-reverse',
                        active && 'text-ink',
                      )}
                    >
                      <span>{column.header}</span>
                      <Icon
                        name={active ? (sort.direction === 'asc' ? 'sortAsc' : 'sortDesc') : 'sort'}
                        className="size-3.5"
                      />
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              )
            })}
          </tr>
        </thead>

        <tbody>
          {isLoading
            ? SKELETON_ROWS.map((index) => (
                <tr key={index} className="border-b border-line/60 last:border-0">
                  {columns.map((column) => (
                    <td key={column.key} className="h-13 px-4">
                      <span className="block h-3 w-3/4 animate-pulse rounded-control bg-muted-surface" />
                    </td>
                  ))}
                </tr>
              ))
            : displayed.map((row) => (
                <tr
                  key={rowKey(row)}
                  tabIndex={onRowActivate ? 0 : undefined}
                  onClick={onRowActivate ? () => onRowActivate(row) : undefined}
                  onKeyDown={onRowActivate ? activate(row) : undefined}
                  className={cn(
                    'animate-fade-in border-b border-line/60 last:border-0 transition-colors duration-120 ease-out',
                    tall ? 'h-14' : 'h-13',
                    onRowActivate && 'cursor-pointer hover:bg-surface-hover focus-visible:bg-surface-hover',
                  )}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn('px-4 py-2 align-middle', column.numeric ? 'text-end font-mono' : 'text-start')}
                    >
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  )
}
