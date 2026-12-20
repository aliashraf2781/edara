import { useNavigate } from 'react-router'
import { formatPercent, formatScore } from '~/lib/format'
import { useTableParams } from '~/lib/hooks/use-table-params'
import { useDict } from '~/lib/i18n/use-dict'
import { DataTable } from '~/ui/data-table'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { NoAccess } from '~/ui/no-access'
import { PageHeader } from '~/ui/page-header'
import { Pagination } from '~/ui/pagination'
import { paginationLabels } from '~/ui/pagination-labels'
import { SearchInput } from '~/ui/search-input'
import { Select } from '~/ui/select'
import { adminText } from '~/portals/admin/admin.i18n'
import { useSchoolInsights } from '~/portals/admin/api/insights'
import { PERMISSION } from '~/portals/admin/api/permissions'
import { useAdminSession } from '~/portals/admin/auth/session-context'
import {
  filterByNameOrCode,
  OVERVIEW_PAGE_SIZE,
  pageOf,
  PLATFORM_TERMS,
  platformTotals,
  sortByPassRate,
} from './overview/overview-rows'
import { useOverviewColumns } from './overview/use-overview-columns'
import { resultsText } from './results.i18n'
import { StatCards } from './stat-cards'

const DEFAULTS = { term: '', search: '' } as const

export function InsightsOverviewScreen() {
  const text = useDict(resultsText)
  const shell = useDict(adminText)
  const navigate = useNavigate()
  const { can } = useAdminSession()
  const { values, page, setValue, setPage } = useTableParams(DEFAULTS)
  const columns = useOverviewColumns()

  const term = values.term !== '' ? values.term : PLATFORM_TERMS[0].value
  const insights = useSchoolInsights(term)

  if (!can(PERMISSION.viewTenants)) {
    return <NoAccess title={text.overview.title} description={shell.guard.noAccess} />
  }

  const rows = sortByPassRate(insights.data ?? [])
  const filtered = filterByNameOrCode(rows, values.search)
  const current = pageOf(filtered, page)
  const totals = platformTotals(rows)
  const stats = text.overview.stats

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={text.overview.title}
        description={text.overview.description}
        actions={
          <Select
            aria-label={text.filters.term}
            className="min-w-48"
            options={[...PLATFORM_TERMS]}
            value={term}
            onChange={(event) => setValue('term', event.target.value)}
          />
        }
      />

      <StatCards
        items={[
          { label: stats.schools, value: String(rows.length) },
          { label: stats.students, value: String(totals.students) },
          { label: stats.results, value: String(totals.results) },
          { label: stats.passRate, value: formatPercent(totals.passed, totals.results) },
          { label: stats.average, value: formatScore(totals.average) },
        ]}
      />

      {insights.isError ? (
        <ErrorState error={insights.error} onRetry={() => void insights.refetch()} labels={shell.error} />
      ) : (
        <>
          <SearchInput
            label={text.overview.searchLabel}
            value={values.search}
            onChange={(event) => setValue('search', event.target.value)}
          />
          <DataTable
            caption={text.overview.title}
            columns={columns}
            rows={current.rows}
            rowKey={(row) => row.code}
            onRowActivate={(row) => navigate(`/admin/schools/${row.code}/results`)}
            isLoading={insights.isLoading}
            empty={<EmptyState title={text.overview.emptyTitle} description={text.overview.emptyBody} />}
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
      )}
    </div>
  )
}
