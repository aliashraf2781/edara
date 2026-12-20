import { Icon } from './icon'

export function NoAccess({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-card bg-surface px-6 py-16 text-center">
      <span className="flex size-14 items-center justify-center rounded-compact bg-sunken text-ink">
        <Icon name="shield" className="size-6" />
      </span>
      <p className="text-h2 font-semibold text-ink">{title}</p>
      <p className="max-w-prose text-small text-muted">{description}</p>
    </div>
  )
}
