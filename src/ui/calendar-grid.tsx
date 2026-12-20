import { useState } from 'react'
import { useLocale } from '~/lib/i18n/locale-context'
import { useDict } from '~/lib/i18n/use-dict'
import {
  getMonthGrid,
  getMonthOptions,
  getWeekdayLabels,
  getYearOptions,
  shiftMonth,
  todayIso,
} from './calendar-utils'
import { cn } from './cn'
import { controlsText } from './controls.i18n'
import { Icon } from './icon'
import { Select } from './select'

interface CalendarGridProps {
  selected?: string
  rangeStart?: string
  rangeEnd?: string
  hoverIso?: string | null
  initialYear: number
  initialMonth: number
  onSelect: (iso: string) => void
  onHover?: (iso: string | null) => void
  onClear?: () => void
}

export function CalendarGrid({
  selected,
  rangeStart,
  rangeEnd,
  hoverIso,
  initialYear,
  initialMonth,
  onSelect,
  onHover,
  onClear,
}: CalendarGridProps) {
  const { locale } = useLocale()
  const text = useDict(controlsText)
  const [view, setView] = useState({ year: initialYear, month: initialMonth })
  const today = todayIso()
  const weekStart = locale === 'ar' ? 6 : 0
  const weekdays = getWeekdayLabels(locale, weekStart)
  const cells = getMonthGrid(view.year, view.month, weekStart)
  const previewEnd = rangeStart && !rangeEnd && hoverIso ? hoverIso : rangeEnd
  const [low, high] =
    rangeStart && previewEnd
      ? rangeStart <= previewEnd ? [rangeStart, previewEnd] : [previewEnd, rangeStart]
      : [null, null]

  const move = (delta: number) => setView((curr) => shiftMonth(curr.year, curr.month, delta))

  return (
    <div className="flex w-72 flex-col gap-3">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label={text.prevMonth}
          className="flex size-9 shrink-0 items-center justify-center rounded-control text-ink transition-colors duration-120 ease-out hover:bg-sunken"
        >
          <Icon name="chevronStart" directional className="size-4" />
        </button>

        <div className="grid min-w-0 flex-1 grid-cols-[1.2fr_0.9fr] gap-1.5">
          <Select
            compact
            aria-label={text.month}
            options={getMonthOptions(locale)}
            value={String(view.month)}
            onChange={(event) => setView((curr) => ({ ...curr, month: Number(event.target.value) }))}
          />
          <Select
            compact
            aria-label={text.year}
            options={getYearOptions(view.year)}
            value={String(view.year)}
            onChange={(event) => setView((curr) => ({ ...curr, year: Number(event.target.value) }))}
          />
        </div>

        <button
          type="button"
          onClick={() => move(1)}
          aria-label={text.nextMonth}
          className="flex size-9 shrink-0 items-center justify-center rounded-control text-ink transition-colors duration-120 ease-out hover:bg-sunken"
        >
          <Icon name="chevronEnd" directional className="size-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1" role="row">
        {weekdays.map((label) => (
          <span key={label} className="label-micro py-1 text-center text-[10px]">
            {label}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1" onMouseLeave={() => onHover?.(null)}>
        {cells.map((cell) => {
          const isSelected = cell.iso === selected || cell.iso === rangeStart || cell.iso === rangeEnd
          const inRange = Boolean(low && high && cell.iso > low && cell.iso < high)
          return (
            <button
              key={cell.iso}
              type="button"
              onClick={() => onSelect(cell.iso)}
              onMouseEnter={() => onHover?.(cell.iso)}
              className={cn(
                'relative flex size-9 items-center justify-center rounded-control font-mono text-small transition-colors duration-120 ease-out',
                isSelected
                  ? 'bg-primary font-semibold text-primary-foreground'
                  : inRange
                    ? 'bg-accent/55 text-accent-foreground'
                    : cell.inMonth ? 'text-ink hover:bg-sunken' : 'text-muted/45 hover:bg-sunken',
                cell.iso === today && !isSelected && 'ring-1 ring-line-strong',
              )}
            >
              {cell.day}
            </button>
          )
        })}
      </div>

      <div className="flex items-center justify-between border-t border-line/60 pt-2.5">
        <button type="button" onClick={() => onSelect(today)} className="rounded-control px-2.5 py-1.5 text-xs font-semibold text-ink hover:bg-sunken">
          {text.today}
        </button>
        {onClear ? (
          <button type="button" onClick={onClear} className="rounded-control px-2.5 py-1.5 text-xs font-medium text-muted hover:bg-sunken hover:text-danger">
            {text.clear}
          </button>
        ) : null}
      </div>
    </div>
  )
}
