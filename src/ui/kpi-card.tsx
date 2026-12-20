import { cn } from './cn'

export type KpiVariant = 'standard' | 'inverted' | 'featured'

interface KpiCardProps {
  label: string
  value: string
  detail?: string
  progress?: number
  variant?: KpiVariant
  className?: string
}

const VARIANT_CLASS: Record<KpiVariant, string> = {
  standard: 'rounded-card bg-surface text-ink',
  inverted: 'rounded-featured bg-inverted text-inverted-foreground',
  featured:
    'relative overflow-hidden rounded-featured bg-surface text-ink before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-accent',
}

export function KpiCard({
  label,
  value,
  detail,
  progress,
  variant = 'standard',
  className,
}: KpiCardProps) {
  const isInverted = variant === 'inverted'
  const clamped =
    progress === undefined ? null : Math.max(0, Math.min(100, Number.isFinite(progress) ? progress : 0))

  return (
    <div className={cn('flex flex-col justify-between gap-3 p-6', VARIANT_CLASS[variant], className)}>
      <div className="flex items-center justify-between gap-2">
        <dt className={cn('label-micro', isInverted && 'text-inverted-muted')}>{label}</dt>
        {isInverted ? (
          <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
        ) : null}
      </div>

      <dd data-numeric className="font-mono text-kpi leading-none font-semibold tracking-tight text-start">
        <span dir="ltr">{value}</span>
      </dd>

      {clamped !== null ? (
        <div
          aria-hidden="true"
          className={cn(
            'h-1.5 w-full overflow-hidden rounded-pill',
            isInverted ? 'bg-inverted-muted/25' : 'bg-muted-surface',
          )}
        >
          <div
            className={cn(
              'chart-bar-fill h-full rounded-pill',
              isInverted ? 'bg-accent' : 'bg-primary',
            )}
            style={{ width: `${clamped}%` }}
          />
        </div>
      ) : null}

      {detail ? (
        <p className={cn('text-small', isInverted ? 'text-inverted-muted' : 'text-muted')}>
          {detail}
        </p>
      ) : null}
    </div>
  )
}

interface KpiGridProps {
  columns?: 3 | 4 | 5
  className?: string
  children: React.ReactNode
}

const GRID_COLUMNS: Record<3 | 4 | 5, string> = {
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4',
  5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
}

export function KpiGrid({ columns = 4, className, children }: KpiGridProps) {
  return <dl className={cn('grid gap-4', GRID_COLUMNS[columns], className)}>{children}</dl>
}
