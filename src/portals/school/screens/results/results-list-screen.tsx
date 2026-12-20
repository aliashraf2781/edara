import { useState } from 'react'
import { useDebouncedValue } from '~/lib/hooks/use-debounced-value'
import { useTableParams } from '~/lib/hooks/use-table-params'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { DataTable, type Column } from '~/ui/data-table'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { Icon } from '~/ui/icon'
import { PageHeader } from '~/ui/page-header'
import { Pagination } from '~/ui/pagination'
import { paginationLabels } from '~/ui/pagination-labels'
import { SearchInput } from '~/ui/search-input'
import { useStudentList } from '~/portals/school/api/students'
import type { Student, StudentTermSubject } from '~/portals/school/api/types'
import { useCurriculumNames } from '~/portals/school/api/use-term-options'
import { schoolText } from '~/portals/school/school.i18n'
import { fullName } from '../students/student-name'
import { buildEditContext } from './build-edit-context'
import { ResultEntryDrawer } from './result-entry-drawer'
import { ResultsFilters } from './results-filters'
import { resultsText } from './results.i18n'
import { StudentReportModal } from './student-report-modal'

const PER_PAGE = 20
const DEFAULTS = { term: '', grade: '', classroom: '', search: '' } as const

/**
 * Browsing results here means finding a student and reading their whole
 * report card, not scanning a flat list of subject rows — so the list is
 * students, and picking one opens their term's full subject table.
 */
export function ResultsListScreen() {
  const text = useDict(resultsText)
  const shell = useDict(schoolText)
  const { values, page, setValue, setValues, setPage } = useTableParams(DEFAULTS)
  const [entering, setEntering] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [editingSubject, setEditingSubject] = useState<StudentTermSubject | null>(null)
  const { termName } = useCurriculumNames()
  const search = useDebouncedValue(values.search)

  const list = useStudentList({
    page,
    perPage: PER_PAGE,
    search,
    gradeId: values.grade || undefined,
    classroomId: values.classroom || undefined,
  })

  // Narrowing the grade invalidates whatever classroom was picked. Both go
  // through one setValues() call: two setValue() calls in the same tick race
  // in react-router's setSearchParams and only the last one lands.
  const changeGrade = (value: string) => setValues({ grade: value, classroom: '' })

  const editContext =
    editingSubject && selectedStudent
      ? buildEditContext({
          student: selectedStudent,
          subject: editingSubject,
          termId: values.term,
          termName: termName(values.term),
        })
      : undefined

  const columns: readonly Column<Student>[] = [
    { key: 'name', header: text.columns.student, cell: (row) => fullName(row) },
    { key: 'code', header: text.columns.code, cell: (row) => <span className="font-mono">{row.student_code}</span> },
    {
      key: 'classroom',
      header: text.filters.classroom,
      cell: (row) => row.current_enrollment?.classroom?.name ?? shell.common.none,
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={text.title}
        description={text.description}
        actions={
          <Button variant="primary" onClick={() => setEntering(true)}>
            <Icon name="plus" />
            {text.newResult}
          </Button>
        }
      />

      <ResultsFilters values={values} onChange={setValue} onGradeChange={changeGrade} />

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
            onRowActivate={setSelectedStudent}
            isLoading={list.isLoading}
            empty={<EmptyState title={text.noStudentsTitle} description={text.noStudentsBody} />}
          />
          {list.data ? (
            <Pagination meta={list.data.meta} onPageChange={setPage} labels={paginationLabels(shell.common)} />
          ) : null}
        </>
      )}

      <StudentReportModal
        student={selectedStudent}
        termId={values.term}
        onClose={() => setSelectedStudent(null)}
        onEditSubject={setEditingSubject}
      />
      <ResultEntryDrawer open={entering} onClose={() => setEntering(false)} />
      <ResultEntryDrawer
        open={editingSubject !== null}
        onClose={() => setEditingSubject(null)}
        editContext={editContext}
      />
    </div>
  )
}
