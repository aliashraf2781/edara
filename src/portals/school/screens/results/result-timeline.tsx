import { formatDateTime } from '~/lib/format'
import { useLocale } from '~/lib/i18n/locale-context'
import { useDict } from '~/lib/i18n/use-dict'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { Icon } from '~/ui/icon'
import { Stamp } from '~/ui/stamp'
import type { ResultTransition } from '~/portals/school/api/types'
import { resultsText } from './results.i18n'
import { STATUS_TONE } from './workflow'

export function ResultTimeline({ transitions }: { transitions: readonly ResultTransition[] }) {
  const text = useDict(resultsText)
  const { locale } = useLocale()

  return (
    <Card>
      <CardHeader title={text.timeline} />
      <CardBody>
        {transitions.length === 0 ? (
          <p className="text-small text-muted">{text.timelineEmpty}</p>
        ) : (
          <ol className="flex flex-col gap-4">
            {transitions.map((entry) => (
              <li key={entry.id} className="flex gap-4 border-s-2 border-line ps-4">
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {entry.from_status ? (
                      <>
                        <Stamp tone={STATUS_TONE[entry.from_status]}>{text.statuses[entry.from_status]}</Stamp>
                        <Icon name="chevronEnd" className="size-4 text-muted" directional />
                      </>
                    ) : null}
                    <Stamp tone={STATUS_TONE[entry.to_status]}>{text.statuses[entry.to_status]}</Stamp>
                  </div>
                  <p className="font-mono text-small text-muted">
                    {formatDateTime(entry.created_at, locale)}
                    {entry.causer_name ? ` · ${text.by} ${entry.causer_name}` : ''}
                  </p>
                  {entry.reason ? <p className="text-small text-ink">{entry.reason}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        )}
      </CardBody>
    </Card>
  )
}
