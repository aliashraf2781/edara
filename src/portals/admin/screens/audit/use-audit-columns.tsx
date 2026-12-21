import { formatDateTime } from '~/lib/format'
import { useLocale } from '~/lib/i18n/locale-context'
import { useDict } from '~/lib/i18n/use-dict'
import { cn } from '~/ui/cn'
import type { Column } from '~/ui/data-table'
import { Stamp, type StampTone } from '~/ui/stamp'
import type { AuditLogEntry } from '~/portals/admin/api/types'
import { AUDIT_TIME_ZONE, highlightTone } from './audit-format'
import { auditText } from './audit.i18n'

const DASH = '—'

const MARKER_TONE: Partial<Record<StampTone, string>> = {
  danger: 'bg-danger',
  attention: 'bg-attention',
}

const TEXT_TONE: Partial<Record<StampTone, string>> = {
  danger: 'text-danger',
  attention: 'text-attention',
}

type PersonTypeLabels = { school: string; platform: string }

const renderPerson = (causer: AuditLogEntry['causer'], labels: PersonTypeLabels) => (
  <div className="flex min-w-0 max-w-56 flex-wrap items-center gap-x-2 gap-y-1">
    {causer.name ? (
      <bdi className="min-w-0 break-words font-medium text-ink">{causer.name}</bdi>
    ) : (
      <span className="text-muted">{DASH}</span>
    )}
    {causer.type ? (
      <Stamp tone={causer.type === 'platform' ? 'outline' : 'neutral'} dot={false} className="min-h-5 px-2 py-0">
        {labels[causer.type]}
      </Stamp>
    ) : null}
  </div>
)

const renderAction = (row: AuditLogEntry, eventLabels: ReadonlyMap<string, string>) => {
  const tone = highlightTone(row.event)
  const label = row.description || (row.event ? eventLabels.get(row.event) : undefined) || DASH
  const marker = tone ? MARKER_TONE[tone] : undefined

  return (
    <div className="flex min-w-48 max-w-sm items-stretch gap-2.5">
      {marker ? <span className={cn('my-0.5 w-1 shrink-0 rounded-pill', marker)} aria-hidden="true" /> : null}
      <span className={cn('min-w-0 line-clamp-2 break-words text-small text-ink', tone && 'font-medium', tone && TEXT_TONE[tone])}>
        {label}
      </span>
    </div>
  )
}

const renderSchool = (school: AuditLogEntry['school'], platformWide: string) => {
  if (!school) return <span className="text-small text-muted">{platformWide}</span>

  return (
    <div className="flex min-w-0 max-w-56 flex-col gap-0.5">
      <span className="line-clamp-1 break-words font-medium text-ink">{school.name}</span>
      <span className="w-fit text-start font-mono text-xs text-muted" dir="ltr">
        {school.code}
      </span>
    </div>
  )
}

const renderSubject = (name: string | null) =>
  name ? (
    <bdi className="block max-w-56 line-clamp-2 break-words text-small text-secondary-ink">{name}</bdi>
  ) : (
    <span className="text-muted">{DASH}</span>
  )

export function useAuditColumns(eventLabels: ReadonlyMap<string, string>): readonly Column<AuditLogEntry>[] {
  const text = useDict(auditText)
  const { locale } = useLocale()

  return [
    {
      key: 'time',
      header: text.columns.time,
      cell: (row) => (
        <span className="inline-block whitespace-nowrap font-mono text-small text-secondary-ink" dir="ltr">
          {formatDateTime(row.createdAt, locale, AUDIT_TIME_ZONE)}
        </span>
      ),
    },
    { key: 'person', header: text.columns.person, cell: (row) => renderPerson(row.causer, text.personType) },
    { key: 'action', header: text.columns.action, cell: (row) => renderAction(row, eventLabels) },
    { key: 'school', header: text.columns.school, cell: (row) => renderSchool(row.school, text.platformWide) },
    { key: 'subject', header: text.columns.subject, cell: (row) => renderSubject(row.subjectName) },
  ]
}
