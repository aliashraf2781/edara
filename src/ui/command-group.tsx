import { cn } from './cn'
import { Icon } from './icon'
import type { CommandItem } from './command-palette'

interface CommandGroupProps {
  title: string
  items: readonly CommandItem[]
  offset: number
  safeIndex: number
  onHover: (index: number) => void
  onSelect: (item: CommandItem) => void
}

export function CommandGroup({
  title,
  items,
  offset,
  safeIndex,
  onHover,
  onSelect,
}: CommandGroupProps) {
  if (items.length === 0) return null

  return (
    <div className="flex flex-col gap-1">
      <p className="label-micro px-3 pt-2 pb-1">{title}</p>
      {items.map((item, idx) => {
        const globalIndex = offset + idx
        const isActive = globalIndex === safeIndex
        return (
          <button
            key={item.id}
            type="button"
            role="option"
            aria-selected={isActive}
            onMouseEnter={() => onHover(globalIndex)}
            onClick={() => onSelect(item)}
            className={cn(
              'flex min-h-11 w-full items-center gap-3 rounded-control px-3 text-start text-small font-medium',
              'transition-colors duration-120 ease-out',
              isActive ? 'bg-nav-active text-nav-active-foreground' : 'text-ink hover:bg-sunken',
            )}
          >
            <Icon name={item.icon} className="size-[18px] shrink-0" />
            <span className="min-w-0 flex-1 truncate">{item.label}</span>
            {isActive ? <Icon name="enter" className="size-4 shrink-0 opacity-75" /> : null}
          </button>
        )
      })}
    </div>
  )
}
