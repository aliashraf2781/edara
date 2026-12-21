import type { ReactNode } from 'react'
import { formatDateTime } from '~/lib/format'
import { useLocale } from '~/lib/i18n/locale-context'
import { useDict } from '~/lib/i18n/use-dict'
import { cn } from '~/ui/cn'
import { DefinitionList } from '~/ui/definition-list'
import { Drawer } from '~/ui/drawer'
import { Stamp } from '~/ui/stamp'
import type { AuditLogEntry } from '~/portals/admin/api/types'
import { AuditChanges } from './audit-changes'
import { AUDIT_TIME_ZONE, detailDefinitions, highlightTone } from './audit-format'
import { auditText } from './audit.i18n'

interface AuditDetailDrawerProps {
  entry: AuditLogEntry | null
  onClose: () => void
}

const DASH = '—'

function Section({ title, divided = true, children }: { title: string; divided?: boolean; children: ReactNode }) {
  return (
    <section className={cn('flex flex-col gap-3', divided && 'border-t border-line/60 pt-5')}>
      <h3 className="text-body font-semibold text-ink">{title}</h3>
      {children}
    </section>
  )
}

function MonoValue({ value, fallback, compact = false }: { value: string | null; fallback: string; compact?: boolean }) {
  if (!value) return <span className="text-small text-muted">{fallback}</span>
  return (
    <span className={cn('inline-block max-w-full break-all font-mono text-secondary-ink', compact ? 'text-xs' : 'text-small')} dir="ltr">
      {value}
    </span>
  )
}

function SummaryPerson({ causer }: { causer: AuditLogEntry['causer'] }) {
  const text = useDict(auditText)
  return (
    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
      {causer.name ? <bdi className="break-words font-medium text-ink">{causer.name}</bdi> : <span className="text-small text-muted">{DASH}</span>}
      {causer.type ? (
        <Stamp tone={causer.type === 'platform' ? 'outline' : 'neutral'} dot={false} className="min-h-5 px-2 py-0">
          {text.personType[causer.type]}
        </Stamp>
      ) : null}
    </span>
  )
}

function SummaryPanel({ entry }: { entry: AuditLogEntry }) {
  const text = useDict(auditText)
  const { locale } = useLocale()
  const tone = highlightTone(entry.event)
  const school = entry.school ? (
    <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span className="break-words font-medium text-ink">{entry.school.name}</span>
      <span className="font-mono text-xs text-muted" dir="ltr">{entry.school.code}</span>
    </span>
  ) : (
    <span className="text-small text-muted">{text.platformWide}</span>
  )
  const subject = entry.subjectName
    ? <bdi className="block break-words text-small text-ink">{entry.subjectName}</bdi>
    : <span className="text-small text-muted">{DASH}</span>
  const time = <span className="inline-block font-mono text-small text-ink" dir="ltr">{formatDateTime(entry.createdAt, locale, AUDIT_TIME_ZONE)}</span>
  return (
    <div className="flex flex-col gap-4 rounded-compact bg-sunken p-4">
      {tone && entry.event ? <div className="flex"><span dir="ltr"><Stamp tone={tone} className="font-mono">{entry.event}</Stamp></span></div> : null}
      <DefinitionList
        columns={1}
        items={[
          { term: text.columns.time, value: time },
          { term: text.columns.person, value: <SummaryPerson causer={entry.causer} /> },
          { term: text.columns.school, value: school },
          { term: text.columns.subject, value: subject },
        ]}
      />
    </div>
  )
}

function TechnicalPanel({ entry }: { entry: AuditLogEntry }) {
  const text = useDict(auditText)
  return (
    <div className="rounded-compact border border-line bg-sunken/60 p-4">
      <DefinitionList
        columns={1}
        items={[
          { term: text.detail.id, value: <MonoValue value={entry.id} fallback={DASH} /> },
          { term: text.detail.subjectType, value: <MonoValue value={entry.subjectType} fallback={DASH} /> },
          { term: text.detail.ip, value: <MonoValue value={entry.ip} fallback={text.detail.unknown} /> },
          { term: text.detail.userAgent, value: <MonoValue value={entry.userAgent} fallback={text.detail.unknown} compact /> },
        ]}
      />
    </div>
  )
}

export function AuditDetailDrawer({ entry, onClose }: AuditDetailDrawerProps) {
  const text = useDict(auditText)
  const details = entry ? detailDefinitions(entry.details, text) : []
  const detailItems = details.map((item) => ({
    ...item,
    value: <bdi className="block break-words text-small text-ink">{item.value}</bdi>,
  }))
  return (
    <Drawer open={entry !== null} onClose={onClose} title={entry?.description ?? text.title} closeLabel={text.detail.close}>
      {entry ? (
        <div className="flex flex-col gap-5">
          <Section title={text.detail.summary} divided={false}><SummaryPanel entry={entry} /></Section>
          <Section title={text.detail.changes}><AuditChanges changes={entry.changes} /></Section>
          <Section title={text.detail.details}>
            {details.length === 0 ? (
              <p className="rounded-control border border-dashed border-line bg-sunken/60 px-4 py-3 text-small text-muted">{text.detail.noDetails}</p>
            ) : (
              <div className="rounded-compact border border-line p-4"><DefinitionList columns={2} items={detailItems} /></div>
            )}
          </Section>
          <Section title={text.detail.technical}><TechnicalPanel entry={entry} /></Section>
        </div>
      ) : null}
    </Drawer>
  )
}
