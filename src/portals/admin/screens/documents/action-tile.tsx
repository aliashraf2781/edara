import { Icon, type IconName } from '~/ui/icon'

interface ActionTileProps {
  icon: IconName
  title: string
  hint: string
  onClick: () => void
}

export function ActionTile({ icon, title, hint, onClick }: ActionTileProps) {
  return (
    <button
      type="button"
      className="flex flex-col gap-1 rounded-card border border-line bg-surface p-5 text-start transition-colors duration-150 ease-out hover:bg-sunken"
      onClick={onClick}
    >
      <span className="flex items-center gap-2 font-semibold text-ink">
        <Icon name={icon} className="text-accent" />
        {title}
      </span>
      <span className="text-small text-muted">{hint}</span>
    </button>
  )
}
