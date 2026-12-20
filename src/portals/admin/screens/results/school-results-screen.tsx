import { useState } from 'react'
import { useParams } from 'react-router'
import { formatPercent, formatScore } from '~/lib/format'
import { useDebouncedValue } from '~/lib/hooks/use-debounced-value'
import { useTableParams } from '~/lib/hooks/use-table-params'
import { useDict } from '~/lib/i18n/use-dict'
import { ErrorState } from '~/ui/error-state'
import { NoAccess } from '~/ui/no-access'
import { adminText } from '~/portals/admin/admin.i18n'
import { useAdminReference, useSchoolStats } from '~/portals/admin/api/insights'
import { useSchoolStudents } from '~/portals/admin/api/school-students'
import { PERMISSION } from '~/portals/admin/api/permissions'
import { useAdminSession } from '~/portals/admin/auth/session-context'
import { narrowFilters, type FilterKey } from './filters'
import { resultsText } from './results.i18n'
import { ResultsToolbar } from './results-toolbar'
import { GradeStatsTable } from './school/grade-stats-table'
import { SchoolCharts } from './school/school-charts'
import { SchoolPageHeader } from './school/school-page-header'
import { SchoolStudentsTable } from './school/school-students-table'
import { StudentPreviewModal, type PreviewedStudent } from './school/student-preview-modal'
import { SubjectStatsTable } from './school/subject-stats-table'
import { useStudentColumns } from './school/use-student-columns'
import { StatCards } from './stat-cards'

const PER_PAGE = 25
const DEFAULTS = { term: '', grade: '', classroom: '', subject: '', search: '' } as const
// No subject filter — this screen lists students, not one row per subject,
// and a subject only means something once a grade narrows which one.
const TOOLBAR_FIELDS: readonly FilterKey[] = ['search', 'term', 'grade', 'classroom']

export function SchoolResultsScreen() {
  const text = useDict(resultsText)
  const shell = useDict(adminText)
  const { can } = useAdminSession()
  const code = useParams().code ?? ''
  const { values, page, setValue, setPage, clear } = useTableParams(DEFAULTS)
  const search = useDebouncedValue(values.search)
  const [previewed, setPreviewed] = useState<PreviewedStudent | null>(null)
  const columns = useStudentColumns()

  const allowed = can(PERMISSION.viewTenant) || can(PERMISSION.viewTenants)
  const reference = useAdminReference(code)
  // Stats are term-scoped — without a term the API returns empty aggregates,
  // so the school's first term stands in until one is picked.
  const termId = values.term !== '' ? values.term : (reference.data?.terms[0]?.id ?? '')
  const filters = narrowFilters(reference.data, { ...values, term: termId })

  const stats = useSchoolStats(code, filters.term, allowed)
  const students = useSchoolStudents(
    code,
    { page, perPage: PER_PAGE, search, gradeId: filters.grade, classroomId: filters.classroom },
    allowed,
  )

  if (!allowed) return <NoAccess title={text.school.resultsTitle} description={shell.guard.noAccess} />

  const figures = stats.data
  const hasFilters = Object.values(values).some((value) => value !== '')

  return (
    <div className="flex flex-col gap-6">
      <SchoolPageHeader code={code} name={figures?.name} description={text.school.resultsDescription} />

      <ResultsToolbar
        reference={reference.data}
        fields={TOOLBAR_FIELDS}
        values={filters}
        onChange={(key, value) => setValue(key, value)}
      />

      {figures ? (
        <StatCards
          columns={4}
          items={[
            {
              label: text.overview.stats.passRate,
              value: formatPercent(figures.passed, figures.results),
              detail: `${figures.passed} / ${figures.results}`,
              progress: figures.results > 0 ? Math.round((figures.passed / figures.results) * 100) : 0,
              variant: 'inverted',
            },
            { label: text.overview.stats.students, value: String(figures.students) },
            { label: text.overview.stats.results, value: String(figures.results) },
            { label: text.overview.stats.average, value: formatScore(figures.average) },
          ]}
        />
      ) : null}

      {figures ? <SchoolCharts figures={figures} /> : null}

      <SchoolStudentsTable
        students={students}
        columns={columns}
        caption={text.school.resultsTitle}
        hasFilters={hasFilters}
        onClearFilters={clear}
        onPageChange={setPage}
        onRowActivate={(row) => setPreviewed({ id: row.id, name: row.name })}
      />

      {stats.isError ? (
        <ErrorState error={stats.error} onRetry={() => void stats.refetch()} labels={shell.error} />
      ) : null}

      {figures ? (
        <div className="grid gap-6 xl:grid-cols-2">
          <GradeStatsTable rows={figures.byGrade} />
          <SubjectStatsTable rows={figures.bySubject} />
        </div>
      ) : null}

      <StudentPreviewModal code={code} student={previewed} termId={filters.term} onClose={() => setPreviewed(null)} />
    </div>
  )
}
