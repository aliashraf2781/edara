import { Icon, type IconName } from '~/ui/icon'

interface ChosenSummaryProps {
  icon: IconName
  name: string
  code: string
}

export function ChosenSummary({ icon, name, code }: ChosenSummaryProps) {
  return (
    <div className="flex items-center gap-3">
      <Icon name={icon} className="text-accent" />
      <div className="flex flex-col">
        <span className="font-semibold text-ink">{name}</span>
        <span className="font-mono text-small text-muted" dir="ltr">
          {code}
        </span>
      </div>
    </div>
  )
}
