import { cn } from './cn'

export type TabItem<T extends string> = { id: T; label: string }

interface TabsProps<T extends string> {
  label: string
  items: readonly TabItem<T>[]
  active: T
  onChange: (id: T) => void
  variant?: 'underline' | 'pill'
}

export function Tabs<T extends string>({
  label,
  items,
  active,
  onChange,
  variant = 'underline',
}: TabsProps<T>) {
  if (variant === 'pill') {
    return (
      <div
        role="tablist"
        aria-label={label}
        className="inline-flex max-w-full gap-1 overflow-x-auto rounded-control bg-sunken p-1"
      >
        {items.map((item) => {
          const selected = item.id === active
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onChange(item.id)}
              className={cn(
                'min-h-10 shrink-0 rounded-control px-4 text-small whitespace-nowrap',
                'transition-colors duration-120 ease-out',
                selected
                  ? 'bg-primary font-medium text-primary-foreground'
                  : 'text-secondary-ink hover:text-ink',
              )}
            >
              {item.label}
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div role="tablist" aria-label={label} className="flex gap-1 overflow-x-auto border-b border-line">
      {items.map((item) => {
        const selected = item.id === active
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            className={cn(
              'min-h-11 shrink-0 border-b-2 px-4 text-small font-medium whitespace-nowrap',
              'transition-colors duration-120 ease-out',
              selected ? 'border-primary text-ink' : 'border-transparent text-muted hover:text-ink',
            )}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
