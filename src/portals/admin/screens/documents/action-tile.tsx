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
      className="flex flex-col gap-2 rounded-card bg-surface p-5 text-start transition-colors duration-120 ease-out hover:bg-surface-hover"
      onClick={onClick}
    >
      <span className="flex items-center gap-3 font-semibold text-ink">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-control bg-accent text-accent-foreground">
          <Icon name={icon} />
        </span>
        {title}
      </span>
      <span className="text-small text-muted">{hint}</span>
    </button>
  )
}
