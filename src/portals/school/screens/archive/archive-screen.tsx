import { isQualitativePass } from '~/lib/curriculum'
import { useTableParams } from '~/lib/hooks/use-table-params'
import { useDict } from '~/lib/i18n/use-dict'
import { DataTable, type Column } from '~/ui/data-table'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { Field } from '~/ui/field'
import { PageHeader } from '~/ui/page-header'
import { Pagination } from '~/ui/pagination'
import { Select } from '~/ui/select'
import { type ArchivedResult, useArchiveYears, useArchivedResults } from '../../api/archive'
import { useCurriculumNames } from '../../api/use-options'
import { schoolText } from '../../school.i18n'
import { archiveText } from './archive.i18n'

const PER_PAGE = 30
const DEFAULTS = { year: '' } as const

/**
 * The results of the older academic years. The platform moves them here when a new year becomes
 * current, so the live screens show the current year only; the school reads the rest, read-only,
 * from this page.
 */
export function ArchiveScreen() {
  const text = useDict(archiveText)
  const shell = useDict(schoolText)
  const { values, page, setValue, setPage } = useTableParams(DEFAULTS)
  const { termName } = useCurriculumNames()
  const years = useArchiveYears()

  // The newest archived year is shown by default, so the page never opens on an empty prompt.
  const yearId = values.year || years.data?.[0]?.academic_year_id || ''
  const list = useArchivedResults({ academicYearId: yearId, page, perPage: PER_PAGE })

  const studentName = (row: ArchivedResult) =>
    [row.student?.first_name, row.student?.father_name, row.student?.family_name].filter(Boolean).join(' ')

  const mark = (row: ArchivedResult) => {
    if (row.is_absent) return text.absent
    if (row.qualitative_rating !== null) return isQualitativePass(row.qualitative_rating) ? text.passed : text.failed
    if (row.score === null) return shell.common.none
    return `${row.score} / ${row.max_score ?? 100}`
  }

  const columns: readonly Column<ArchivedResult>[] = [
    { key: 'student', header: text.columns.student, cell: (row) => studentName(row) || shell.common.none },
    {
      key: 'code',
      header: text.columns.code,
      cell: (row) => <span className="font-mono">{row.student?.student_code ?? shell.common.none}</span>,
    },
    { key: 'subject', header: text.columns.subject, cell: (row) => row.grade_subject?.subject?.name ?? shell.common.none },
    { key: 'term', header: text.columns.term, cell: (row) => termName(String(row.exam_period_id)) },
    { key: 'mark', header: text.columns.mark, numeric: true, cell: mark },
  ]

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={text.title} description={text.description} />

      {years.isError ? (
        <ErrorState error={years.error} onRetry={() => void years.refetch()} labels={shell.error} />
      ) : years.data && years.data.length === 0 ? (
        <EmptyState title={text.noneYearTitle} description={text.noneYearBody} />
      ) : (
        <>
          <div className="max-w-sm">
            <Field label={text.year}>
              {(props) => (
                <Select
                  {...props}
                  value={yearId}
                  onChange={(event) => setValue('year', event.target.value)}
                  options={(years.data ?? []).map((year) => ({
                    value: year.academic_year_id,
                    label: text.yearOption(year.code, year.results),
                  }))}
                  placeholder={text.pickYear}
                />
              )}
            </Field>
          </div>

          {list.isError ? (
            <ErrorState error={list.error} onRetry={() => void list.refetch()} labels={shell.error} />
          ) : (
            <>
              <DataTable
                caption={text.title}
                columns={columns}
                rows={list.data?.data ?? []}
                rowKey={(row) => String(row.id)}
                isLoading={list.isLoading || years.isLoading}
                empty={<EmptyState title={text.emptyTitle} description={text.emptyBody} />}
              />

              {list.data ? (
                <Pagination
                  meta={list.data.meta}
                  onPageChange={setPage}
                  labels={{
                    previous: shell.common.previous,
                    next: shell.common.next,
                    summary: (meta) => shell.common.pageSummary(meta.current_page, meta.last_page, meta.total),
                  }}
                />
              ) : null}
            </>
          )}
        </>
      )}
    </div>
  )
}
