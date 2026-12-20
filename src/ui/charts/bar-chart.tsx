import { useState } from 'react'
import { cn } from '../cn'
import { VerticalBars } from './vertical-bars'

export interface BarChartDatum {
  id: string
  label: string
  value: number
  displayValue: string
  secondary?: string
  tone?: 'primary' | 'accent' | 'muted' | 'info'
}

interface BarChartProps {
  ariaLabel: string
  data: readonly BarChartDatum[]
  maxValue?: number
  orientation?: 'horizontal' | 'vertical'
  onSelect?: (id: string) => void
  className?: string
}

const BAR_TONE: Record<NonNullable<BarChartDatum['tone']>, string> = {
  primary: 'bg-chart-1',
  accent: 'bg-chart-2',
  muted: 'bg-chart-3',
  info: 'bg-chart-5',
}

export function BarChart({
  ariaLabel,
  data,
  maxValue,
  orientation = 'horizontal',
  onSelect,
  className,
}: BarChartProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  if (data.length === 0) return null

  const peak = maxValue ?? Math.max(...data.map((item) => item.value), 1)

  if (orientation === 'vertical') {
    return (
      <VerticalBars
        ariaLabel={ariaLabel}
        data={data}
        peak={peak}
        activeId={activeId}
        onActiveChange={setActiveId}
        onSelect={onSelect}
        className={className}
      />
    )
  }

  return (
    <figure aria-label={ariaLabel} className={cn('flex flex-col gap-3', className)}>
      {data.map((item) => {
        const pct = Math.max(0, Math.min(100, (item.value / peak) * 100))
        const Interactive = onSelect ? 'button' : 'div'
        return (
          <Interactive
            key={item.id}
            type={onSelect ? 'button' : undefined}
            onClick={onSelect ? () => onSelect(item.id) : undefined}
            onMouseEnter={() => setActiveId(item.id)}
            onMouseLeave={() => setActiveId(null)}
            className={cn(
              'flex w-full flex-col gap-1.5 rounded-control text-start outline-none transition-opacity duration-120 ease-out',
              onSelect && '-m-1.5 cursor-pointer p-1.5 hover:bg-sunken/70',
              activeId && activeId !== item.id && 'opacity-60',
            )}
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="min-w-0 truncate text-small font-medium text-ink">{item.label}</span>
              <span className="flex shrink-0 items-baseline gap-2">
                {item.secondary ? (
                  <span className="font-mono text-xs text-muted" dir="ltr">
                    {item.secondary}
                  </span>
                ) : null}
                <span className="font-mono text-small font-semibold text-ink" dir="ltr">
                  {item.displayValue}
                </span>
              </span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-pill bg-muted-surface">
              <div
                className={cn('chart-bar-fill h-full rounded-pill', BAR_TONE[item.tone ?? 'primary'])}
                style={{ width: `${Math.max(pct, pct > 0 ? 2 : 0)}%` }}
              />
            </div>
          </Interactive>
        )
      })}
    </figure>
  )
}
