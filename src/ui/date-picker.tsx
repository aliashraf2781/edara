import type { ComponentProps } from 'react'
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
import { useSyncedField } from './use-synced-field'

type DatePickerProps = Omit<ComponentProps<'input'>, 'type'>

export function DatePicker({
  className,
  ref: externalRef,
  value,
  defaultValue,
  onChange,
  onBlur,
  disabled,
  id,
  name,
  required,
  placeholder,
  ...rest
}: DatePickerProps) {
  const { locale } = useLocale()
  const text = useDict(controlsText)
  const { rootRef, triggerRef, open, openAbove, measureAndToggle, close } = useDismissiblePopover(360)

  const { assignRef, currentValue, emitChange } = useSyncedField<HTMLInputElement>({
    externalRef,
    controlledValue: value,
    defaultValue,
    prototype: HTMLInputElement.prototype,
  })

  const parsed = parseIsoDate(currentValue)
  const now = new Date()

  const pickDate = (iso: string) => {
    emitChange(iso)
    close(true)
  }

  return (
    <div ref={rootRef} className="relative w-full">
      <input
        ref={assignRef}
        type="text"
        name={name}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        onBlur={onBlur}
        onFocus={() => triggerRef.current?.focus()}
        disabled={disabled}
        required={required}
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
      />

      <button
        id={id}
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={rest['aria-invalid']}
        aria-describedby={rest['aria-describedby']}
        aria-label={rest['aria-label']}
        disabled={disabled}
        onClick={() => {
          if (!disabled) measureAndToggle()
        }}
        className={controlClass(rest['aria-invalid'] === true, cn('flex items-center justify-between gap-2 text-start', className))}
      >
        <span className={cn('min-w-0 flex-1 truncate font-mono text-small', !currentValue && 'font-sans text-muted')}>
          {currentValue ? formatDate(currentValue, locale) : (placeholder ?? text.pickDate)}
        </span>
        <Icon name="calendar" className="size-4 shrink-0 text-muted" />
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label={text.pickDate}
          className={cn(
            'animate-dropdown-in absolute inset-s-0 z-50 rounded-card border border-line bg-surface p-4',
            openAbove ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
          )}
        >
          <CalendarGrid
            selected={currentValue}
            initialYear={parsed?.year ?? now.getFullYear()}
            initialMonth={parsed?.month ?? now.getMonth()}
            onSelect={pickDate}
            onClear={currentValue ? () => pickDate('') : undefined}
          />
        </div>
      ) : null}
    </div>
  )
}
