import type { UseQueryResult } from '@tanstack/react-query'
import type { Paginated } from '~/lib/api/envelope'
import { useDict } from '~/lib/i18n/use-dict'
import { adminText } from '~/portals/admin/admin.i18n'
import type { SchoolStudentRow } from '~/portals/admin/api/school-data-types'
import { Button } from '~/ui/button'
import { DataTable, type Column } from '~/ui/data-table'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { Pagination } from '~/ui/pagination'
import { paginationLabels } from '~/ui/pagination-labels'
import { resultsText } from '../results.i18n'

interface SchoolStudentsTableProps {
  students: UseQueryResult<Paginated<SchoolStudentRow>>
  columns: readonly Column<SchoolStudentRow>[]
  caption: string
  hasFilters: boolean
  onClearFilters: () => void
  onPageChange: (page: number) => void
  onRowActivate: (row: SchoolStudentRow) => void
}

export function SchoolStudentsTable({
  students,
  columns,
  caption,
  hasFilters,
  onClearFilters,
  onPageChange,
  onRowActivate,
}: SchoolStudentsTableProps) {
  const text = useDict(resultsText)
  const shell = useDict(adminText)

  if (students.isError) {
    return <ErrorState error={students.error} onRetry={() => void students.refetch()} labels={shell.error} />
  }

  return (
    <>
      <DataTable
        caption={caption}
        columns={columns}
        rows={students.data?.data ?? []}
        rowKey={(row) => row.id}
        onRowActivate={onRowActivate}
        isLoading={students.isLoading}
        empty={
          <EmptyState
            title={hasFilters ? text.school.noResultsTitle : text.school.emptyTitle}
            description={hasFilters ? text.school.noResultsBody : text.school.emptyBody}
            action={hasFilters ? <Button onClick={onClearFilters}>{text.filters.clear}</Button> : null}
          />
        }
      />
      {students.data ? (
        <Pagination meta={students.data.meta} onPageChange={onPageChange} labels={paginationLabels(shell.common)} />
      ) : null}
    </>
  )
}
