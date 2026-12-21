import { useDict } from '~/lib/i18n/use-dict'
import { Icon } from '~/ui/icon'
import type { AuditChange } from '~/portals/admin/api/types'
import { fieldLabel, formatAuditValue } from './audit-format'
import { auditText } from './audit.i18n'

interface AuditChangesProps {
  changes: Record<string, AuditChange>
}

interface ChangeItemProps {
  field: string
  change: AuditChange
}

function ChangeItem({ field, change }: ChangeItemProps) {
  const text = useDict(auditText)

  return (
    <li className="flex flex-col gap-2.5 rounded-compact border border-line bg-surface p-3.5">
      <span className="label-micro text-secondary-ink">{fieldLabel(field, text)}</span>
      {change === null ? (
        <div className="inline-flex w-fit items-center gap-1.5 rounded-control bg-sunken px-2.5 py-1.5 text-small text-secondary-ink">
          <Icon name="eyeOff" className="size-3.5 text-muted" />
          <span>{text.detail.privateChange}</span>
        </div>
      ) : (
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-1 rounded-control bg-sunken px-3 py-2">
            <span className="label-micro">{text.detail.oldValue}</span>
            <bdi className="block break-words text-small text-muted">{formatAuditValue(change.old, text)}</bdi>
          </div>
          <div className="flex min-w-0 flex-col gap-1 rounded-control border border-line border-s-2 border-s-primary bg-surface px-3 py-2">
            <span className="label-micro text-secondary-ink">{text.detail.newValue}</span>
            <bdi className="block break-words text-small font-semibold text-ink">{formatAuditValue(change.new, text)}</bdi>
          </div>
        </div>
      )}
    </li>
  )
}

/** A `null` change is a private field: its value is never kept, only that it changed. */
export function AuditChanges({ changes }: AuditChangesProps) {
  const text = useDict(auditText)
  const entries = Object.entries(changes)

  if (entries.length === 0) {
    return (
      <p className="rounded-control border border-dashed border-line bg-sunken/60 px-4 py-3 text-small text-muted">
        {text.detail.noChanges}
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-2.5">
      {entries.map(([field, change]) => (
        <ChangeItem key={field} field={field} change={change} />
      ))}
    </ul>
  )
}
