import type { ReactNode } from 'react'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  meta?: ReactNode
  actions?: ReactNode
}

export function PageHeader({ eyebrow, title, description, meta, actions }: PageHeaderProps) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
      <div className="flex min-w-0 flex-col gap-2">
        {eyebrow ? <p className="label-micro">{eyebrow}</p> : null}
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="heading-display text-display text-ink">{title}</h1>
          {meta}
        </div>
        {description ? <p className="max-w-prose text-small text-muted">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2.5">{actions}</div> : null}
    </header>
  )
}
