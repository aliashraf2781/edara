import { useDict } from '~/lib/i18n/use-dict'
import { isImportPending, isImportStalled } from '~/portals/school/api/import-status'
import type { ImportReport } from '~/portals/school/api/import-types'
import { Spinner } from '~/ui/spinner'
import { Stamp } from '~/ui/stamp'
import { importsText } from './imports.i18n'

const STATUS_TONE = { completed: 'success', failed: 'danger' } as const

export function ImportStatusBadge({ row }: { row: ImportReport }) {
  const text = useDict(importsText)

  if (isImportPending(row.status)) {
    return isImportStalled(row) ? (
      <Stamp tone="attention">{text.statusStalled}</Stamp>
    ) : (
      <span className="inline-flex items-center gap-2 text-small text-accent">
        <Spinner className="size-4" />
        {text.statusProcessing}
      </span>
    )
  }

  const tone = row.status === 'completed' || row.status === 'failed' ? STATUS_TONE[row.status] : 'attention'
  return <Stamp tone={tone}>{text.statusLabels[row.status] ?? row.status}</Stamp>
}
