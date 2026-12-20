import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from './cn'
import { Icon, type IconName } from './icon'

export interface DropdownItem {
  id: string
  label: string
  icon?: IconName
  destructive?: boolean
  dividerBefore?: boolean
  disabled?: boolean
  onSelect: () => void
}

interface DropdownMenuProps {
  trigger: ReactNode
  triggerLabel: string
  header?: ReactNode
  items: readonly DropdownItem[]
  align?: 'start' | 'end'
  className?: string
}

export function DropdownMenu({
  trigger,
  triggerLabel,
  header,
  items,
  align = 'end',
  className,
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={rootRef} className={cn('relative inline-flex', className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={triggerLabel}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 items-center gap-2.5 rounded-control px-1.5 transition-colors duration-120 ease-out hover:bg-sunken"
      >
        {trigger}
      </button>

      {open ? (
        <div
          role="menu"
          className={cn(
            'animate-dropdown-in absolute top-full z-40 mt-2 w-64 rounded-dropdown border border-line bg-surface p-1.5',
            align === 'end' ? 'inset-e-0' : 'inset-s-0',
          )}
        >
          {header ? <div className="border-b border-line/60 px-3 py-2.5">{header}</div> : null}

          <div className="flex flex-col gap-0.5 pt-1">
            {items.map((item) => (
              <div key={item.id}>
                {item.dividerBefore ? <div role="separator" className="my-1 border-t border-line/60" /> : null}
                <button
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  onClick={() => {
                    setOpen(false)
                    item.onSelect()
                  }}
                  className={cn(
                    'flex min-h-10 w-full items-center gap-2.5 rounded-control px-3 text-start text-small font-medium',
                    'transition-colors duration-120 ease-out disabled:pointer-events-none disabled:opacity-45',
                    item.destructive
                      ? 'text-danger hover:bg-danger/10'
                      : 'text-ink hover:bg-sunken',
                  )}
                >
                  {item.icon ? <Icon name={item.icon} className="size-4 shrink-0" /> : null}
                  <span className="truncate">{item.label}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}
