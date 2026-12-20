import type { ReactNode } from 'react'
import { Icon } from './icon'

/** A quiet explanatory note with an info icon, for facts the user should read before acting. */
export function InfoNote({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-start gap-2 rounded-control border border-line border-s-2 border-s-accent bg-sunken px-3 py-2 text-small text-muted">
      <Icon name="info" className="size-4 text-accent" />
      <span>{children}</span>
    </p>
  )
}
