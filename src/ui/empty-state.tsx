import type { ReactNode } from 'react'
import { Icon } from './icon'

interface EmptyStateProps {
  title: string
  description: string
  action?: ReactNode
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-card bg-surface px-6 py-16 text-center">
      <span className="flex size-14 items-center justify-center rounded-compact bg-sunken text-ink">
        <Icon name="inbox" className="size-6" />
      </span>
      <div className="flex flex-col gap-1.5">
        <p className="text-h2 font-semibold text-ink">{title}</p>
        <p className="max-w-prose text-small text-muted">{description}</p>
      </div>
      {action}
    </div>
  )
}
