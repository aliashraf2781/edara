import { useState } from 'react'
import { useParams } from 'react-router'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { ErrorState } from '~/ui/error-state'
import { Icon } from '~/ui/icon'
import { LoadingBlock } from '~/ui/loading-block'
import { PageHeader } from '~/ui/page-header'
import { Stamp } from '~/ui/stamp'
import { useToast } from '~/ui/toast'
import { useResult, useTransitionResult } from '~/portals/school/api/results'
import type { ResultStatus } from '~/portals/school/api/types'
import { useSchoolSession } from '~/portals/school/auth/session-context'
import { schoolText } from '~/portals/school/school.i18n'
import { ResultDetailCard } from './result-detail-card'
import { ResultTimeline } from './result-timeline'
import { resultsText } from './results.i18n'
import { TransitionDialog } from './transition-dialog'
import { nextStatuses, STATUS_TONE } from './workflow'

export function ResultDetailScreen() {
  const text = useDict(resultsText)
  const shell = useDict(schoolText)
  const { can } = useSchoolSession()
  const { notify, notifyError } = useToast()
  const id = useParams().id ?? ''
  const result = useResult(id)
  const transition = useTransitionResult(id)
  const [target, setTarget] = useState<ResultStatus | null>(null)

  if (result.isPending) return <LoadingBlock label={shell.guard.loading} />
  if (result.isError) {
    return <ErrorState error={result.error} onRetry={() => void result.refetch()} labels={shell.error} />
  }

  const record = result.data
  // Only the moves the server would accept, narrowed further by role.
  const moves = nextStatuses(record.status, can.canReviewResults)

  const runTransition = async (reason: string | undefined) => {
    if (!target) return
    try {
      await transition.mutateAsync({ status: target, reason })
      notify('success', text.transitioned)
      setTarget(null)
    } catch (error) {
      notifyError(error, shell.error.title)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={record.student_name}
        description={record.subject_name}
        meta={<Stamp tone={STATUS_TONE[record.status]}>{text.statuses[record.status]}</Stamp>}
        actions={
          moves.length === 0 ? null : (
            <div className="flex flex-wrap gap-3">
              {moves.map((status) => (
                <Button
                  key={status}
                  variant="primary"
                  destructive={status === 'rejected'}
                  onClick={() => setTarget(status)}
                >
                  {text.actions[status]}
                </Button>
              ))}
            </div>
          )
        }
      />

      {!can.canReviewResults ? (
        <p className="flex items-center gap-2 text-small text-muted">
          <Icon name="info" className="size-4" />
          {text.teacherNote}
        </p>
      ) : null}

      <ResultDetailCard record={record} />
      <ResultTimeline transitions={record.transitions ?? []} />

      {target ? (
        <TransitionDialog
          key={target}
          target={target}
          loading={transition.isPending}
          onClose={() => setTarget(null)}
          onConfirm={runTransition}
        />
      ) : null}
    </div>
  )
}
