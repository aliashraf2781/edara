export type SortDirection = 'asc' | 'desc'

export interface SortState {
  key: string
  direction: SortDirection
}

export type SortValue = string | number | null | undefined

export function nextSort(current: SortState | null, key: string): SortState | null {
  if (!current || current.key !== key) return { key, direction: 'asc' }
  if (current.direction === 'asc') return { key, direction: 'desc' }
  return null
}

function compareValues(a: SortValue, b: SortValue, collator: Intl.Collator): number {
  const aEmpty = a === null || a === undefined || a === ''
  const bEmpty = b === null || b === undefined || b === ''
  if (aEmpty && bEmpty) return 0
  if (aEmpty) return 1
  if (bEmpty) return -1
  if (typeof a === 'number' && typeof b === 'number') return a - b
  return collator.compare(String(a), String(b))
}

export function sortRows<T>(
  rows: readonly T[],
  sort: SortState | null,
  getValue: ((row: T) => SortValue) | undefined,
  locale: string,
): readonly T[] {
  if (!sort || !getValue) return rows
  const collator = new Intl.Collator(locale, { numeric: true, sensitivity: 'base' })
  const factor = sort.direction === 'asc' ? 1 : -1
  return [...rows].sort((a, b) => compareValues(getValue(a), getValue(b), collator) * factor)
}
