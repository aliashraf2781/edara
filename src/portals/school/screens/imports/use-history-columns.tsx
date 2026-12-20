import { useLocale } from '~/lib/i18n/locale-context'
import { useDict } from '~/lib/i18n/use-dict'
import { formatDateTime } from '~/lib/format'
import type { ImportReport } from '~/portals/school/api/import-types'
import { useCurriculumNames } from '~/portals/school/api/use-term-options'
import { useSchoolSession } from '~/portals/school/auth/session-context'
import { Button } from '~/ui/button'
import type { Column } from '~/ui/data-table'
import { ImportStatusBadge } from './import-status-badge'
import { importsText } from './imports.i18n'

interface HistoryActions {
  onView: (id: string) => void
  onDelete: (row: ImportReport) => void
}

/** Zeros only mean something once the import has finished. */
const count = (row: ImportReport, value: number) =>
  row.status === 'completed' || row.status === 'failed' ? value : '—'

const named = (name: string, id: string) => (
  <span title={`#${id}`} className={name === id ? 'text-muted' : undefined}>
    {name === id ? '—' : name}
  </span>
)

export function useHistoryColumns({ onView, onDelete }: HistoryActions): readonly Column<ImportReport>[] {
  const text = useDict(importsText)
  const { locale } = useLocale()
  const { can } = useSchoolSession()
  const { termName, gradeName } = useCurriculumNames()
  const head = text.historyColumns

  return [
    { key: 'file', header: head.file, cell: (row) => row.file_name },
    { key: 'grade', header: head.grade, cell: (row) => named(gradeName(row.grade_id), row.grade_id) },
    { key: 'term', header: head.term, cell: (row) => named(termName(row.term_id), row.term_id) },
    { key: 'status', header: head.status, cell: (row) => <ImportStatusBadge row={row} /> },
    { key: 'students', header: head.students, numeric: true, cell: (row) => count(row, row.total_rows) },
    { key: 'imported', header: head.imported, numeric: true, cell: (row) => count(row, row.imported_rows) },
    { key: 'errors', header: head.errors, numeric: true, cell: (row) => count(row, row.invalid_rows) },
    {
      key: 'date',
      header: head.date,
      cell: (row) => <span dir="auto">{formatDateTime(row.created_at, locale)}</span>,
    },
    {
      key: 'open',
      header: head.details,
      cell: (row) => (
        <span className="flex items-center gap-1">
          <Button variant="ghost" onClick={() => onView(String(row.id))}>
            {text.view} #{row.id}
          </Button>
          {/* Deleting an uploaded file: the school's owner and admins only. */}
          {can.isAdmin && row.status !== 'processing' ? (
            <Button variant="ghost" destructive onClick={() => onDelete(row)}>
              {text.deleteUpload}
            </Button>
          ) : null}
        </span>
      ),
    },
  ]
}
