import { Link } from 'react-router'
import { Icon } from './icon'

export interface BreadcrumbItem {
  label: string
  to?: string
}

interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[]
  ariaLabel: string
}

export function Breadcrumbs({ items, ariaLabel }: BreadcrumbsProps) {
  if (items.length === 0) return null

  return (
    <nav aria-label={ariaLabel} className="min-w-0">
      <ol className="flex min-w-0 items-center gap-1.5 text-small">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-1.5">
              {index > 0 ? (
                <Icon name="chevronEnd" directional className="size-3.5 shrink-0 text-muted" />
              ) : null}
              {!isLast && item.to ? (
                <Link
                  to={item.to}
                  className="truncate rounded-control px-1 py-0.5 text-muted transition-colors duration-120 ease-out hover:bg-sunken hover:text-ink"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isLast ? 'truncate font-semibold text-ink' : 'truncate text-muted'}
                >
                  {item.label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
