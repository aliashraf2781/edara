import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Icon } from '~/ui/icon'
import { Select } from '~/ui/select'
import { printPage } from '~/portals/admin/screens/print-page'
import { resultsText } from '../results.i18n'

interface Choice {
  value: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
}

interface ExtractToolbarProps {
  term: Choice
  /** Absent when the grade has no international form. */
  kind: Choice | null
  onBack: () => void
  onFill: () => void
}

export function ExtractToolbar({ term, kind, onBack, onFill }: ExtractToolbarProps) {
  const { print: text, issue } = useDict(resultsText)

  return (
    <div className="extract-chrome flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-6 py-4">
      <div className="flex items-center gap-3">
        <Button onClick={onBack}>
          <Icon name="chevronStart" directional />
          {text.back}
        </Button>
        <Select
          aria-label={text.term}
          className="min-w-44"
          value={term.value}
          onChange={(event) => term.onChange(event.target.value)}
          options={term.options}
        />
        {kind ? (
          <Select
            aria-label={text.kind}
            className="min-w-44"
            value={kind.value}
            onChange={(event) => kind.onChange(event.target.value)}
            options={kind.options}
          />
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={onFill}>
          <Icon name="pencil" />
          {issue.fill}
        </Button>
        <Button variant="primary" onClick={printPage}>
          <Icon name="download" />
          {text.action}
        </Button>
      </div>
    </div>
  )
}
