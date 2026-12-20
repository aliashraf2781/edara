import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Icon } from '~/ui/icon'
import { AttentionNote } from './attention-note'
import { importsText } from './imports.i18n'
import type { TermSelection } from './use-term-selection'

interface TermCheckNoticeProps {
  selection: TermSelection
  onSwitchTerm: (termId: string) => void
}

/** What the server thinks of the picked term, once a file and a term are both chosen. */
export function TermCheckNotice({ selection, onSwitchTerm }: TermCheckNoticeProps) {
  const text = useDict(importsText)
  const { termCheck, check, detectedTerm, terms } = selection

  if (termCheck.isFetching) {
    return (
      <p className="text-small text-muted" aria-live="polite">
        {text.termChecking}
      </p>
    )
  }
  if (check?.status === 'match') {
    return (
      <p className="flex items-center gap-2 text-small text-success" aria-live="polite">
        <Icon name="check" className="size-4 shrink-0" />
        {text.termMatch}
      </p>
    )
  }
  if (check?.status === 'unverified') return <p className="text-small text-muted">{text.termUnverified}</p>
  if (check?.status !== 'mismatch') return null

  const canSwitch = detectedTerm && terms.data?.some((term) => term.id === detectedTerm.id)
  return (
    <AttentionNote className="flex flex-col gap-2">
      <p className="flex items-start gap-2">
        <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
        <span>{check.message ?? text.termMismatch(check.detected?.name ?? '')}</span>
      </p>
      <p className="text-muted">{text.termKeep}</p>
      {canSwitch ? (
        <div className="flex justify-start">
          <Button onClick={() => onSwitchTerm(detectedTerm.id)}>{text.termSwitch(detectedTerm.name)}</Button>
        </div>
      ) : null}
    </AttentionNote>
  )
}
