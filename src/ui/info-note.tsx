import type { ReactNode } from 'react'
import { Icon } from './icon'

export function InfoNote({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-start gap-2.5 rounded-control border border-line border-s-2 border-s-info bg-sunken px-3.5 py-2.5 text-small text-ink">
      <Icon name="info" className="mt-0.5 size-4 text-info" />
      <span>{children}</span>
    </p>
  )
}
