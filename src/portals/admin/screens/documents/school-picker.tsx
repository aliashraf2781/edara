import { useState } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { DataTable } from '~/ui/data-table'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { Pagination } from '~/ui/pagination'
import { paginationLabels } from '~/ui/pagination-labels'
import { SearchInput } from '~/ui/search-input'
import { Select } from '~/ui/select'
import { adminText } from '~/portals/admin/admin.i18n'
import { useSchoolInsights } from '~/portals/admin/api/insights'
import type { SchoolStats } from '~/portals/admin/api/school-data-types'
import { filterByNameOrCode, OVERVIEW_PAGE_SIZE, pageOf, PLATFORM_TERMS } from '../results/overview/overview-rows'
import { documentsText } from './documents.i18n'
import { statsForStage, type StageId } from './stages'
import { useSchoolColumns } from './use-school-columns'

interface SchoolPickerProps {
  stage: StageId
  onPick: (school: SchoolStats) => void
}

export function SchoolPicker({ stage, onPick }: SchoolPickerProps) {
  const text = useDict(documentsText)
  const shell = useDict(adminText)
  const [term, setTerm] = useState<string>(PLATFORM_TERMS[0].value)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const insights = useSchoolInsights(term)
  const columns = useSchoolColumns(onPick)

  if (insights.isError) {
    return <ErrorState error={insights.error} onRetry={() => void insights.refetch()} labels={shell.error} />
  }

  const uploaded = (insights.data ?? []).flatMap((row) => statsForStage(row, stage) ?? [])
  const filtered = filterByNameOrCode(uploaded, search)
  const current = pageOf(filtered, page)

  const changeSearch = (value: string) => {
    setSearch(value)
    setPage(1)
  }
  const changeTerm = (value: string) => {
    setTerm(value)
    setPage(1)
  }

  return (
    <>
      <div className="flex flex-wrap items-end gap-4">
        <SearchInput
          label={text.schoolSearch}
          value={search}
          onChange={(event) => changeSearch(event.target.value)}
          className="sm:max-w-sm"
        />
        <Select
          aria-label={text.term}
          className="min-w-48"
          options={[...PLATFORM_TERMS]}
          value={term}
          onChange={(event) => changeTerm(event.target.value)}
        />
      </div>
      <DataTable
        caption={text.stepSchool}
        columns={columns}
        rows={current.rows}
        rowKey={(row) => row.code}
        onRowActivate={onPick}
        isLoading={insights.isLoading}
        empty={<EmptyState title={text.noSchoolsTitle} description={text.noSchoolsBody} />}
      />
      <Pagination
        meta={{
          total: filtered.length,
          per_page: OVERVIEW_PAGE_SIZE,
          current_page: current.currentPage,
          last_page: current.lastPage,
        }}
        onPageChange={setPage}
        labels={paginationLabels(shell.common)}
      />
    </>
  )
}
