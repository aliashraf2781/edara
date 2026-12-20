import { useEffect, useRef, useState } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { cn } from './cn'
import { controlsText } from './controls.i18n'
import { Icon } from './icon'

export interface ListboxOption {
  value: string
  label: string
}

interface SelectListboxProps {
  options: readonly ListboxOption[]
  selectedValue: string
  activeIndex: number
  openAbove: boolean
  onHover: (index: number) => void
  onSelect: (value: string) => void
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[\u064b-\u065f\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .trim()
}

export function SelectListbox({
  options,
  selectedValue,
  activeIndex,
  openAbove,
  onHover,
  onSelect,
}: SelectListboxProps) {
  const text = useDict(controlsText)
  const [query, setQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)
  const showSearch = options.length > 8

  useEffect(() => {
    if (showSearch) searchRef.current?.focus()
  }, [showSearch])

  const term = normalize(query)
  const visible = term
    ? options.filter((option) => normalize(option.label).includes(term))
    : options

  return (
    <div
      className={cn(
        'animate-dropdown-in absolute inset-s-0 z-50 min-w-full rounded-dropdown border border-line bg-surface p-1.5',
        openAbove ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
      )}
    >
      {showSearch ? (
        <div className="mb-1 flex items-center gap-2 rounded-control border border-line bg-sunken px-2.5">
          <Icon name="search" className="size-4 shrink-0 text-muted" />
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={text.searchOptions}
            aria-label={text.searchOptions}
            className="h-9 min-w-0 flex-1 bg-transparent text-small text-ink outline-none placeholder:text-muted"
          />
        </div>
      ) : null}

      <div role="listbox" className="flex max-h-64 flex-col gap-0.5 overflow-y-auto">
        {visible.length === 0 ? (
          <p className="px-3 py-4 text-center text-small text-muted">{text.noMatches}</p>
        ) : (
          visible.map((option, index) => {
            const isSelected = option.value === selectedValue
            const isActive = index === activeIndex && term === ''
            return (
              <button
                key={`${option.value}-${index}`}
                type="button"
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => onHover(index)}
                onClick={() => onSelect(option.value)}
                className={cn(
                  'flex min-h-10 w-full items-center justify-between gap-3 rounded-control px-3 text-start text-small font-medium whitespace-nowrap',
                  'transition-colors duration-120 ease-out',
                  isActive
                    ? 'bg-nav-active text-nav-active-foreground'
                    : isSelected
                      ? 'bg-sunken font-semibold text-ink'
                      : 'text-ink hover:bg-sunken',
                )}
              >
                <span className="min-w-0 flex-1 truncate">{option.label}</span>
                {isSelected ? (
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-pill bg-accent text-accent-foreground">
                    <Icon name="check" className="size-3" />
                  </span>
                ) : null}
              </button>
            )
          })
        )}
      </div>
    </div>
  )
}
