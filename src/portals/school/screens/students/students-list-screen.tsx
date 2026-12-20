import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useDebouncedValue } from '~/lib/hooks/use-debounced-value'
import { useTableParams } from '~/lib/hooks/use-table-params'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { DataTable } from '~/ui/data-table'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { Icon } from '~/ui/icon'
import { PageHeader } from '~/ui/page-header'
import { Pagination } from '~/ui/pagination'
import { paginationLabels } from '~/ui/pagination-labels'
import { SearchInput } from '~/ui/search-input'
import { useStudentList } from '~/portals/school/api/students'
import type { Student } from '~/portals/school/api/types'
import { schoolText } from '~/portals/school/school.i18n'
import { DeleteStudentDialog } from './delete-student-dialog'
import { StudentDrawer } from './student-drawer'
import { studentsText } from './students.i18n'
import { useStudentColumns } from './use-student-columns'

const PER_PAGE = 20
const DEFAULTS = { search: '' } as const

export function StudentsListScreen() {
  const text = useDict(studentsText)
  const shell = useDict(schoolText)
  const navigate = useNavigate()
  const { values, page, setValue, setPage } = useTableParams(DEFAULTS)
  const search = useDebouncedValue(values.search)
  const list = useStudentList({ page, perPage: PER_PAGE, search })

  // `{ student: null }` is the create form; `null` means the drawer is closed.
  const [editing, setEditing] = useState<{ student: Student | null } | null>(null)
  const [removing, setRemoving] = useState<Student | null>(null)
  const columns = useStudentColumns({ onEdit: (student) => setEditing({ student }), onRemove: setRemoving })

  const isSearching = values.search !== ''
  const openCreate = () => setEditing({ student: null })

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={text.title}
        description={text.description}
        actions={
          <Button variant="primary" onClick={openCreate}>
            <Icon name="plus" />
            {text.newStudent}
          </Button>
        }
      />

      <SearchInput
        label={text.searchLabel}
        value={values.search}
        onChange={(event) => setValue('search', event.target.value)}
      />

      {list.isError ? (
        <ErrorState error={list.error} onRetry={() => void list.refetch()} labels={shell.error} />
      ) : (
        <>
          <DataTable
            caption={text.title}
            columns={columns}
            rows={list.data?.data ?? []}
            rowKey={(row) => row.id}
            onRowActivate={(row) => navigate(`/school/students/${row.id}`)}
            isLoading={list.isLoading}
            tall
            empty={
              <EmptyState
                title={isSearching ? text.noResultsTitle : text.emptyTitle}
                description={isSearching ? text.noResultsBody : text.emptyBody}
                action={
                  isSearching ? null : (
                    <Button variant="primary" onClick={openCreate}>
                      {text.newStudent}
                    </Button>
                  )
                }
              />
            }
          />
          {list.data ? (
            <Pagination meta={list.data.meta} onPageChange={setPage} labels={paginationLabels(shell.common)} />
          ) : null}
        </>
      )}

      <StudentDrawer open={editing !== null} student={editing?.student ?? null} onClose={() => setEditing(null)} />
      <DeleteStudentDialog student={removing} onClose={() => setRemoving(null)} />
    </div>
  )
}
