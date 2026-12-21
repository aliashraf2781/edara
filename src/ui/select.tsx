import { useState, type ComponentProps, type KeyboardEvent } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { cn } from './cn'
import { controlClass } from './control'
import { controlsText } from './controls.i18n'
import { Icon } from './icon'
import { SelectListbox } from './select-listbox'
import { useDismissiblePopover } from './use-dismissible-popover'
import { useSyncedField } from './use-synced-field'

export type SelectOption = { value: string; label: string }

type SelectProps = ComponentProps<'select'> & {
  options: readonly SelectOption[]
  placeholder?: string
  compact?: boolean
}

export function Select({
  options: rawOptions,
  placeholder,
  compact = false,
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
  ...rest
}: SelectProps) {
  const text = useDict(controlsText)
  // The API sends numeric ids, but the field's value is always a string (URL or form), so `===` never matched.
  const options = rawOptions.map((option) => ({ ...option, value: String(option.value) }))
  const { rootRef, triggerRef, open, openAbove, measureAndToggle, close } = useDismissiblePopover(280)
  const [activeIndex, setActiveIndex] = useState(0)

  const { assignRef, currentValue, emitChange } = useSyncedField<HTMLSelectElement>({
    externalRef,
    controlledValue: value,
    defaultValue,
    prototype: HTMLSelectElement.prototype,
  })

  const items: readonly SelectOption[] = placeholder
    ? [{ value: '', label: placeholder }, ...options]
    : options
  const selectedOption = options.find((option) => option.value === currentValue)
  const displayLabel = selectedOption?.label ?? placeholder ?? text.choose

  const toggleOpen = () => {
    if (disabled) return
    if (!open) {
      const idx = items.findIndex((item) => item.value === currentValue)
      setActiveIndex(idx >= 0 ? idx : 0)
    }
    measureAndToggle()
  }

  const pickValue = (nextValue: string) => {
    emitChange(nextValue)
    close(true)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || items.length === 0) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) return toggleOpen()
      const delta = event.key === 'ArrowDown' ? 1 : -1
      setActiveIndex((idx) => (idx + delta + items.length) % items.length)
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (!open) toggleOpen()
      else pickValue(items[activeIndex]?.value ?? currentValue)
    } else if (open && event.key === 'Home') {
      event.preventDefault()
      setActiveIndex(0)
    } else if (open && event.key === 'End') {
      event.preventDefault()
      setActiveIndex(items.length - 1)
    }
  }

  return (
    <div ref={rootRef} className="relative w-full">
      <select
        ref={assignRef}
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
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <button
        id={id}
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={rest['aria-invalid']}
        aria-describedby={rest['aria-describedby']}
        aria-label={rest['aria-label']}
        disabled={disabled}
        onClick={toggleOpen}
        onKeyDown={handleKeyDown}
        className={controlClass(
          rest['aria-invalid'] === true,
          cn('flex items-center justify-between gap-2 text-start', compact && 'h-9 rounded-control px-2.5 text-small', className),
        )}
      >
        <span className={cn('min-w-0 flex-1 truncate', !selectedOption && 'text-muted')}>{displayLabel}</span>
        <Icon name="chevronDown" className={cn('size-4 shrink-0 text-muted transition-transform duration-150 ease-out', open && 'rotate-180 text-ink')} />
      </button>

      {open ? (
        <SelectListbox
          options={items}
          selectedValue={currentValue}
          activeIndex={activeIndex}
          openAbove={openAbove}
          onHover={setActiveIndex}
          onSelect={pickValue}
        />
      ) : null}
    </div>
  )
}
