import { useState } from 'react'
import { cn } from '../cn'

export type DonutTone = 'primary' | 'accent' | 'muted' | 'danger'

export interface DonutSegment {
  id: string
  label: string
  value: number
  tone: DonutTone
}

interface DonutChartProps {
  ariaLabel: string
  segments: readonly DonutSegment[]
  centerValue: string
  centerLabel: string
  className?: string
}

const STROKE_CLASS: Record<DonutTone, string> = {
  primary: 'stroke-chart-1',
  accent: 'stroke-chart-2',
  muted: 'stroke-chart-3',
  danger: 'stroke-danger',
}

const SWATCH_CLASS: Record<DonutTone, string> = {
  primary: 'bg-chart-1',
  accent: 'bg-chart-2',
  muted: 'bg-chart-3',
  danger: 'bg-danger',
}

const RADIUS = 54
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function DonutChart({
  ariaLabel,
  segments,
  centerValue,
  centerLabel,
  className,
}: DonutChartProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const total = segments.reduce((sum, segment) => sum + Math.max(0, segment.value), 0)

  const arcs = segments.reduce<{
    offset: number
    items: Array<DonutSegment & { length: number; dashOffset: number; percent: number }>
  }>(
    (acc, segment) => {
      const safe = Math.max(0, segment.value)
      const fraction = total > 0 ? safe / total : 0
      const length = fraction * CIRCUMFERENCE
      const item = {
        ...segment,
        length,
        dashOffset: -acc.offset,
        percent: Math.round(fraction * 100),
      }
      return { offset: acc.offset + length, items: [...acc.items, item] }
    },
    { offset: 0, items: [] },
  ).items

  const active = activeId ? arcs.find((item) => item.id === activeId) : null

  return (
    <figure
      aria-label={ariaLabel}
      className={cn('flex flex-col items-center gap-6 sm:flex-row sm:items-center', className)}
    >
      <div className="relative flex size-40 shrink-0 items-center justify-center">
        <svg viewBox="0 0 140 140" className="size-full -rotate-90" aria-hidden="true">
          <circle
            cx="70"
            cy="70"
            r={RADIUS}
            fill="none"
            strokeWidth="16"
            className="stroke-muted-surface"
          />
          {arcs.map((arc) =>
            arc.length > 0 ? (
              <circle
                key={arc.id}
                cx="70"
                cy="70"
                r={RADIUS}
                fill="none"
                strokeWidth={activeId === arc.id ? '20' : '16'}
                strokeDasharray={`${arc.length} ${CIRCUMFERENCE}`}
                strokeDashoffset={arc.dashOffset}
                className={cn(
                  'transition-[stroke-width,opacity] duration-150 ease-out',
                  STROKE_CLASS[arc.tone],
                  activeId && activeId !== arc.id && 'opacity-35',
                )}
                onMouseEnter={() => setActiveId(arc.id)}
                onMouseLeave={() => setActiveId(null)}
              />
            ) : null,
          )}
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-mono text-h1 leading-none font-semibold text-ink" dir="ltr">
            {active ? `${active.percent}%` : centerValue}
          </span>
          <span className="mt-1 max-w-24 truncate text-xs text-muted">
            {active ? active.label : centerLabel}
          </span>
        </div>
      </div>

      <figcaption className="flex w-full min-w-0 flex-1 flex-col gap-2">
        {arcs.map((arc) => (
          <div
            key={arc.id}
            tabIndex={0}
            onMouseEnter={() => setActiveId(arc.id)}
            onMouseLeave={() => setActiveId(null)}
            onFocus={() => setActiveId(arc.id)}
            onBlur={() => setActiveId(null)}
            className={cn(
              'flex items-center justify-between gap-3 rounded-control px-3 py-2 transition-colors duration-120 ease-out',
              activeId === arc.id ? 'bg-sunken' : 'hover:bg-sunken/60',
            )}
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <span className={cn('size-2.5 shrink-0 rounded-full', SWATCH_CLASS[arc.tone])} aria-hidden="true" />
              <span className="truncate text-small font-medium text-ink">{arc.label}</span>
            </span>
            <span className="flex shrink-0 items-baseline gap-2 font-mono text-small" dir="ltr">
              <span className="font-semibold text-ink">{arc.value}</span>
              <span className="text-xs text-muted">{arc.percent}%</span>
            </span>
          </div>
        ))}
      </figcaption>
    </figure>
  )
}
