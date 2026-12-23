import { useNavigate, useParams } from 'react-router'
import { useDebouncedValue } from '~/lib/hooks/use-debounced-value'
import { useTableParams } from '~/lib/hooks/use-table-params'
import { useDict } from '~/lib/i18n/use-dict'
import { NoAccess } from '~/ui/no-access'
import { adminText } from '~/portals/admin/admin.i18n'
import { useAdminReference, useSchoolStats } from '~/portals/admin/api/insights'
import { useSchoolStudents } from '~/portals/admin/api/school-students'
import { PERMISSION } from '~/portals/admin/api/permissions'
import { useAdminSession } from '~/portals/admin/auth/session-context'
import { narrowFilters, type FilterKey } from './filters'
import { resultsText } from './results.i18n'
import { ResultsToolbar } from './results-toolbar'
import { SchoolPageHeader } from './school/school-page-header'
import { SchoolStudentsTable } from './school/school-students-table'
import { useStudentColumns } from './school/use-student-columns'

const PER_PAGE = 25
const DEFAULTS = { grade: '', classroom: '', search: '' } as const
const FIELDS: readonly FilterKey[] = ['search', 'grade', 'classroom']

export function SchoolStudentsScreen() {
  const text = useDict(resultsText)
  const shell = useDict(adminText)
  const navigate = useNavigate()
  const { can } = useAdminSession()
  const code = useParams().code ?? ''
  const { values, page, setValue, setPage, clear } = useTableParams(DEFAULTS)
  const search = useDebouncedValue(values.search)

  const allowed = can(PERMISSION.viewTenant) || can(PERMISSION.viewTenants)
  const reference = useAdminReference(code)
  const filters = narrowFilters(reference.data, { ...values, term: '', stage: '', subject: '' })
  const stats = useSchoolStats(code, '', allowed)
  const students = useSchoolStudents(
    code,
    { page, perPage: PER_PAGE, search, gradeId: filters.grade, classroomId: filters.classroom },
    allowed,
  )
  const openStudent = (row: { id: string }) => navigate(`/admin/schools/${code}/students/${row.id}`)
  const columns = useStudentColumns(openStudent)

  if (!allowed) return <NoAccess title={text.school.studentsTitle} description={shell.guard.noAccess} />

  return (
    <div className="flex flex-col gap-6">
      <SchoolPageHeader code={code} name={stats.data?.name} description={text.school.studentsDescription} />

      <ResultsToolbar
        reference={reference.data}
        fields={FIELDS}
        values={filters}
        onChange={(key, value) => {
          if (key === 'term' || key === 'stage' || key === 'subject') return
          setValue(key, value)
        }}
      />

      <SchoolStudentsTable
        students={students}
        columns={columns}
        caption={text.school.studentsTitle}
        hasFilters={Object.values(values).some((value) => value !== '')}
        onClearFilters={clear}
        onPageChange={setPage}
        onRowActivate={openStudent}
      />
    </div>
  )
}
