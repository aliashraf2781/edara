import { createContext, use, type ReactNode } from 'react'
import { NavLink } from 'react-router'
import { cn } from './cn'
import { Icon, type IconName } from './icon'

const SidebarCollapsedContext = createContext(false)

export function SidebarCollapsedProvider({
  collapsed,
  children,
}: {
  collapsed: boolean
  children: ReactNode
}) {
  return <SidebarCollapsedContext value={collapsed}>{children}</SidebarCollapsedContext>
}

interface SidebarBrandProps {
  title: string
  subtitle?: string
  icon: IconName
  collapseLabel: string
  expandLabel: string
  onToggleCollapse: () => void
}

export function SidebarBrand({
  title,
  subtitle,
  icon,
  collapseLabel,
  expandLabel,
  onToggleCollapse,
}: SidebarBrandProps) {
  const collapsed = use(SidebarCollapsedContext)

  return (
    <div
      className={cn(
        'flex items-center gap-3 pb-3',
        collapsed ? 'flex-col justify-center' : 'justify-between px-1',
      )}
    >
      <div className={cn('flex min-w-0 items-center gap-2.5', collapsed && 'justify-center')}>
        <span className="relative flex size-9 shrink-0 items-center justify-center rounded-control bg-primary text-primary-foreground">
          <Icon name={icon} className="size-4.5" />
          <span
            aria-hidden="true"
            className="absolute -end-0.5 -top-0.5 size-2.5 rounded-full border-2 border-surface bg-accent"
          />
        </span>
        {!collapsed ? (
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-small font-semibold text-ink">{title}</span>
            {subtitle ? (
              <span className="truncate font-mono text-xs text-muted" dir="ltr">
                {subtitle}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      <button
        type="button"
        onClick={onToggleCollapse}
        aria-label={collapsed ? expandLabel : collapseLabel}
        title={collapsed ? expandLabel : collapseLabel}
        className="hidden size-8 shrink-0 items-center justify-center rounded-control text-muted transition-colors duration-120 ease-out hover:bg-sunken hover:text-ink md:inline-flex"
      >
        <Icon name={collapsed ? 'sidebarExpand' : 'sidebarCollapse'} directional className="size-4" />
      </button>
    </div>
  )
}

export function SidebarNavGroup({ label, children }: { label: string; children: ReactNode }) {
  const collapsed = use(SidebarCollapsedContext)

  return (
    <div className="flex flex-col gap-1">
      {collapsed ? (
        <div className="mx-2 my-1 border-t border-line/70" aria-hidden="true" />
      ) : (
        <p className="label-micro px-3 pt-1 pb-1">{label}</p>
      )}
      {children}
    </div>
  )
}

export function SidebarNavFooter({ children }: { children: ReactNode }) {
  return <div className="mt-auto flex flex-col gap-1 border-t border-line/70 pt-3">{children}</div>
}

interface SidebarNavLinkProps {
  to: string
  icon: IconName
  label: string
  badge?: ReactNode
}

export function SidebarNavLink({ to, icon, label, badge }: SidebarNavLinkProps) {
  const collapsed = use(SidebarCollapsedContext)

  return (
    <NavLink
      to={to}
      aria-label={collapsed ? label : undefined}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        cn(
          'group relative flex h-11 items-center rounded-control text-body font-semibold',
          'transition-colors duration-120 ease-out',
          collapsed ? 'justify-center px-0' : 'gap-3 px-3',
          isActive
            ? 'bg-nav-active font-bold text-nav-active-foreground'
            : 'text-secondary-ink hover:bg-sunken hover:text-ink',
        )
      }
    >
      <Icon name={icon} className="size-[18px] shrink-0" />
      {!collapsed ? (
        <>
          <span className="min-w-0 flex-1 truncate">{label}</span>
          {badge}
        </>
      ) : (
        <span
          role="tooltip"
          className={cn(
            'pointer-events-none absolute inset-s-full z-50 ms-3 hidden rounded-tooltip bg-tooltip px-2.5 py-1.5',
            'text-xs font-medium whitespace-nowrap text-tooltip-foreground',
            'md:group-hover:block md:group-focus-visible:block',
          )}
        >
          {label}
        </span>
      )}
    </NavLink>
  )
}
