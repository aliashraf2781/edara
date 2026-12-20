import type { ReactNode } from 'react'
import { Breadcrumbs, type BreadcrumbItem } from './breadcrumbs'
import { Button } from './button'
import { Icon } from './icon'

interface TopbarProps {
  onMenuClick: () => void
  menuLabel: string
  breadcrumbs: readonly BreadcrumbItem[]
  breadcrumbLabel: string
  onOpenSearch: () => void
  searchLabel: string
  actions: ReactNode
}

export function Topbar({
  onMenuClick,
  menuLabel,
  breadcrumbs,
  breadcrumbLabel,
  onOpenSearch,
  searchLabel,
  actions,
}: TopbarProps) {
  const currentTitle = breadcrumbs[breadcrumbs.length - 1]?.label ?? ''

  return (
    <header className="sticky top-3 z-10 mx-4 mt-3 flex min-h-16 items-center justify-between gap-3 rounded-card bg-surface px-3 sm:mx-6 sm:px-5 md:min-h-[var(--spacing-topbar)] lg:mx-8">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Button
          variant="ghost"
          size="md"
          iconOnly
          className="md:hidden"
          onClick={onMenuClick}
          aria-label={menuLabel}
        >
          <Icon name="menu" />
        </Button>

        <div className="hidden min-w-0 sm:block">
          <Breadcrumbs items={breadcrumbs} ariaLabel={breadcrumbLabel} />
        </div>
        <p className="truncate text-body font-semibold text-ink sm:hidden">{currentTitle}</p>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label={searchLabel}
          className="inline-flex h-11 items-center gap-2 rounded-card border border-line bg-sunken px-3 text-small text-muted transition-colors duration-120 ease-out hover:border-line-strong hover:text-ink lg:min-w-56 lg:justify-between lg:px-4"
        >
          <span className="flex items-center gap-2">
            <Icon name="search" className="size-4 shrink-0" />
            <span className="hidden lg:inline">{searchLabel}</span>
          </span>
          <kbd className="hidden rounded-tooltip border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted lg:inline" dir="ltr">
            Ctrl K
          </kbd>
        </button>

        {actions}
      </div>
    </header>
  )
}
