import { cn } from '../cn'
import type { BarChartDatum } from './bar-chart'

const BAR_TONE: Record<NonNullable<BarChartDatum['tone']>, string> = {
  primary: 'bg-chart-1',
  accent: 'bg-chart-2',
  muted: 'bg-chart-3',
  info: 'bg-chart-5',
}

interface VerticalBarsProps {
  ariaLabel: string
  data: readonly BarChartDatum[]
  peak: number
  activeId: string | null
  onActiveChange: (id: string | null) => void
  onSelect?: (id: string) => void
  className?: string
}

export function VerticalBars({
  ariaLabel,
  data,
  peak,
  activeId,
  onActiveChange,
  onSelect,
  className,
}: VerticalBarsProps) {
  const active = activeId ? data.find((item) => item.id === activeId) : null

  return (
    <figure aria-label={ariaLabel} className={cn('flex flex-col gap-4', className)}>
      <div className="relative flex h-52 items-end gap-2 border-b border-line pt-4 sm:gap-3">
        <div className="pointer-events-none absolute inset-x-0 top-1/4 border-t border-dashed border-line/60" />
        <div className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-line/60" />
        <div className="pointer-events-none absolute inset-x-0 top-3/4 border-t border-dashed border-line/60" />

        {data.map((item) => {
          const pct = Math.max(0, Math.min(100, (item.value / peak) * 100))
          const Interactive = onSelect ? 'button' : 'div'
          return (
            <Interactive
              key={item.id}
              type={onSelect ? 'button' : undefined}
              onClick={onSelect ? () => onSelect(item.id) : undefined}
              onMouseEnter={() => onActiveChange(item.id)}
              onMouseLeave={() => onActiveChange(null)}
              onFocus={() => onActiveChange(item.id)}
              onBlur={() => onActiveChange(null)}
              className={cn(
                'group relative flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5 rounded-control outline-none',
                onSelect && 'cursor-pointer',
              )}
            >
              <span
                className="font-mono text-[11px] font-medium text-muted transition-colors duration-120 group-hover:text-ink"
                dir="ltr"
              >
                {item.displayValue}
              </span>
              <span
                className={cn(
                  'w-full max-w-14 rounded-t-control transition-opacity duration-120 ease-out',
                  BAR_TONE[item.tone ?? 'primary'],
                  activeId && activeId !== item.id && 'opacity-40',
                )}
                style={{ height: `${Math.max(pct, 2)}%` }}
              />
            </Interactive>
          )
        })}
      </div>

      <div className="flex items-start gap-2 sm:gap-3">
        {data.map((item) => (
          <span
            key={item.id}
            className="min-w-0 flex-1 truncate text-center text-xs text-muted"
            title={item.label}
          >
            {item.label}
          </span>
        ))}
      </div>

      <figcaption aria-live="polite" className="min-h-5 text-small text-muted">
        {active ? (
          <span className="font-medium text-ink">
            {active.label} — <span className="font-mono" dir="ltr">{active.displayValue}</span>
            {active.secondary ? ` (${active.secondary})` : ''}
          </span>
        ) : null}
      </figcaption>
    </figure>
  )
}
