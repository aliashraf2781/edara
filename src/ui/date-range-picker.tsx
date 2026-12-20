import { useState } from 'react'
import { formatDate } from '~/lib/format'
import { useLocale } from '~/lib/i18n/locale-context'
import { useDict } from '~/lib/i18n/use-dict'
import { CalendarGrid } from './calendar-grid'
import { parseIsoDate } from './calendar-utils'
import { cn } from './cn'
import { controlClass } from './control'
import { controlsText } from './controls.i18n'
import { Icon } from './icon'
import { useDismissiblePopover } from './use-dismissible-popover'

interface DateRangePickerProps {
  id?: string
  startValue: string
  endValue: string
  onRangeChange: (start: string, end: string) => void
  startLabel?: string
  endLabel?: string
  invalid?: boolean
  disabled?: boolean
  ariaDescribedBy?: string
}

export function DateRangePicker({
  id,
  startValue,
  endValue,
  onRangeChange,
  startLabel,
  endLabel,
  invalid,
  disabled,
  ariaDescribedBy,
}: DateRangePickerProps) {
  const { locale } = useLocale()
  const text = useDict(controlsText)
  const { rootRef, triggerRef, open, openAbove, measureAndToggle, close } = useDismissiblePopover(390)
  const [hoverIso, setHoverIso] = useState<string | null>(null)
  const [draftStart, setDraftStart] = useState('')

  const toggleOpen = () => {
    if (disabled) return
    if (!open) {
      setDraftStart('')
      setHoverIso(null)
    }
    measureAndToggle()
  }

  const handleSelect = (iso: string) => {
    if (!draftStart) return setDraftStart(iso)
    const [start, end] = draftStart <= iso ? [draftStart, iso] : [iso, draftStart]
    onRangeChange(start, end)
    setDraftStart('')
    setHoverIso(null)
    close(true)
  }

  const activeStart = draftStart || startValue
  const activeEnd = draftStart ? '' : endValue
  const parsed = parseIsoDate(activeStart)
  const now = new Date()
  const hasRange = Boolean(startValue || endValue)

  return (
    <div ref={rootRef} className="relative w-full">
      <button
        id={id}
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={invalid}
        aria-describedby={ariaDescribedBy}
        disabled={disabled}
        onClick={toggleOpen}
        className={controlClass(invalid, 'flex items-center justify-between gap-2 text-start')}
      >
        <span className={cn('min-w-0 flex-1 truncate font-mono text-small', !hasRange && 'font-sans text-muted')}>
          {hasRange
            ? `${startValue ? formatDate(startValue, locale) : '—'}  →  ${endValue ? formatDate(endValue, locale) : '—'}`
            : text.pickRange}
        </span>
        <Icon name="calendar" className="size-4 shrink-0 text-muted" />
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label={text.pickRange}
          className={cn(
            'animate-dropdown-in absolute inset-s-0 z-50 flex flex-col gap-3 rounded-card border border-line bg-surface p-4',
            openAbove ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
          )}
        >
          <div className="flex items-center gap-2 text-xs">
            <span className={cn('flex-1 rounded-control px-2.5 py-1.5 text-center font-medium', !draftStart ? 'bg-nav-active text-nav-active-foreground' : 'bg-sunken text-muted')}>
              {startLabel ?? text.startDate}
            </span>
            <span className={cn('flex-1 rounded-control px-2.5 py-1.5 text-center font-medium', draftStart ? 'bg-nav-active text-nav-active-foreground' : 'bg-sunken text-muted')}>
              {endLabel ?? text.endDate}
            </span>
          </div>

          <CalendarGrid
            rangeStart={activeStart}
            rangeEnd={activeEnd}
            hoverIso={draftStart ? hoverIso : null}
            initialYear={parsed?.year ?? now.getFullYear()}
            initialMonth={parsed?.month ?? now.getMonth()}
            onSelect={handleSelect}
            onHover={setHoverIso}
            onClear={hasRange || draftStart ? () => {
              setDraftStart('')
              onRangeChange('', '')
              close(true)
            } : undefined}
          />
        </div>
      ) : null}
    </div>
  )
}
