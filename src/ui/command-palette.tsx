import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { CommandGroup } from './command-group'
import { commandPaletteText } from './command-palette.i18n'
import { Icon, type IconName } from './icon'
import { useModalElement } from './use-modal-element'

export interface CommandItem {
  id: string
  group: 'navigation' | 'actions'
  label: string
  keywords?: string
  icon: IconName
  onSelect: () => void
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  items: readonly CommandItem[]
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

export function CommandPalette({ open, onClose, items }: CommandPaletteProps) {
  const text = useDict(commandPaletteText)
  const { ref, onBackdropClick } = useModalElement(open, onClose)
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const [wasOpen, setWasOpen] = useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) {
      setQuery('')
      setActiveIndex(0)
    }
  }

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const term = normalize(query)
  const filtered = term
    ? items.filter((item) => normalize(`${item.label} ${item.keywords ?? ''}`).includes(term))
    : items

  const navItems = filtered.filter((item) => item.group === 'navigation')
  const actionItems = filtered.filter((item) => item.group === 'actions')
  const ordered = [...navItems, ...actionItems]
  const safeIndex = ordered.length === 0 ? 0 : Math.min(activeIndex, ordered.length - 1)

  const runItem = (item: CommandItem) => {
    onClose()
    item.onSelect()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (ordered.length === 0) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((safeIndex + 1) % ordered.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((safeIndex - 1 + ordered.length) % ordered.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      runItem(ordered[safeIndex])
    }
  }

  return (
    <dialog
      ref={ref}
      aria-label={text.title}
      onClose={onClose}
      onClick={onBackdropClick}
      className="animate-dialog-in mx-auto mt-[10dvh] mb-auto w-[calc(100%-2rem)] max-w-xl rounded-card border border-line bg-surface p-0 text-ink backdrop:bg-scrim sm:w-full"
    >
      <div onKeyDown={handleKeyDown} className="flex flex-col">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Icon name="search" className="size-5 shrink-0 text-muted" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            placeholder={text.placeholder}
            aria-label={text.placeholder}
            className="h-10 min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-muted sm:text-body"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={text.close}
            className="rounded-tooltip border border-line bg-sunken px-2 py-1 font-mono text-xs text-muted hover:text-ink"
          >
            Esc
          </button>
        </div>

        <div role="listbox" className="max-h-[55dvh] overflow-y-auto p-2">
          {ordered.length === 0 ? (
            <p className="px-4 py-10 text-center text-small text-muted">{text.empty}</p>
          ) : (
            <>
              <CommandGroup title={text.navigation} items={navItems} offset={0} safeIndex={safeIndex} onHover={setActiveIndex} onSelect={runItem} />
              <CommandGroup title={text.actions} items={actionItems} offset={navItems.length} safeIndex={safeIndex} onHover={setActiveIndex} onSelect={runItem} />
            </>
          )}
        </div>

        <footer className="hidden items-center justify-between border-t border-line px-4 py-2.5 text-xs text-muted sm:flex">
          <div className="flex items-center gap-3">
            <span>↑↓ {text.hintNavigate}</span>
            <span>↵ {text.hintOpen}</span>
          </div>
          <span>Esc {text.hintClose}</span>
        </footer>
      </div>
    </dialog>
  )
}
