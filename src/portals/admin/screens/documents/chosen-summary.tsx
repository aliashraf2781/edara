import { Icon, type IconName } from '~/ui/icon'

interface ChosenSummaryProps {
  icon: IconName
  name: string
  code: string
}

export function ChosenSummary({ icon, name, code }: ChosenSummaryProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-control bg-accent text-accent-foreground">
        <Icon name={icon} />
      </span>
      <div className="flex flex-col">
        <span className="font-semibold text-ink">{name}</span>
        <span className="font-mono text-small text-muted" dir="ltr">
          {code}
        </span>
      </div>
    </div>
  )
}
