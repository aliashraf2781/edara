import type { UseQueryResult } from '@tanstack/react-query'
import { useDict } from '~/lib/i18n/use-dict'
import type { Paginated } from '~/lib/api/envelope'
import type { ImportReport } from '~/portals/school/api/import-types'
import { schoolText } from '~/portals/school/school.i18n'
import { DataTable } from '~/ui/data-table'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { importsText } from './imports.i18n'
import { useHistoryColumns } from './use-history-columns'

interface ImportHistoryProps {
  history: UseQueryResult<Paginated<ImportReport>>
  onView: (id: string) => void
  onDelete: (row: ImportReport) => void
}

export function ImportHistory({ history, onView, onDelete }: ImportHistoryProps) {
  const text = useDict(importsText)
  const shell = useDict(schoolText)
  const columns = useHistoryColumns({ onView, onDelete })

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-h1 font-semibold text-ink">{text.historyTitle}</h2>
      {history.isError ? (
        <ErrorState error={history.error} onRetry={() => void history.refetch()} labels={shell.error} />
      ) : (
        <DataTable
          caption={text.historyTitle}
          columns={columns}
          rows={history.data?.data ?? []}
          rowKey={(row) => String(row.id)}
          isLoading={history.isPending}
          empty={<EmptyState title={text.historyTitle} description={text.historyEmpty} />}
        />
      )}
    </div>
  )
}
