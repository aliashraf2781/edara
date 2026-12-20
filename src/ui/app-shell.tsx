import { useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { cn } from './cn'
import { Icon } from './icon'
import { SidebarCollapsedProvider } from './sidebar-nav'

interface AppShellProps {
  sidebar: (options: { collapsed: boolean; onToggleCollapse: () => void }) => ReactNode
  collapsed: boolean
  onToggleCollapse: () => void
  navLabel: string
  closeLabel: string
  header: (onMenuClick: () => void) => ReactNode
  children: ReactNode
}

export function AppShell({
  sidebar,
  collapsed,
  onToggleCollapse,
  navLabel,
  closeLabel,
  header,
  children,
}: AppShellProps) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  const [renderedPathname, setRenderedPathname] = useState(pathname)
  if (pathname !== renderedPathname) {
    setRenderedPathname(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  return (
    <div className="flex min-h-dvh bg-paper text-ink">
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          'fixed inset-0 z-40 bg-scrim transition-opacity duration-200 md:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      />

      <aside
        aria-label={navLabel}
        className={cn(
          'fixed inset-y-0 inset-s-0 z-50 w-72 rounded-e-card bg-surface',
          'transition-[inset-inline-start,width] duration-220 ease-in-out',
          'md:sticky md:top-3 md:z-20 md:my-3 md:ms-3 md:h-[calc(100dvh-1.5rem)] md:shrink-0 md:self-start md:rounded-card',
          collapsed ? 'md:w-[var(--spacing-sidebar-collapsed)]' : 'md:w-[var(--spacing-sidebar)]',
          !open && 'max-md:-inset-s-72',
        )}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label={closeLabel}
          className="absolute inset-e-2 top-2 z-10 flex size-10 items-center justify-center rounded-control text-muted transition-colors duration-120 ease-out hover:bg-sunken hover:text-ink md:hidden"
        >
          <Icon name="close" />
        </button>

        <SidebarCollapsedProvider collapsed={open ? false : collapsed}>
          {sidebar({ collapsed: open ? false : collapsed, onToggleCollapse })}
        </SidebarCollapsedProvider>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {header(() => setOpen(true))}
        <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-shell">{children}</div>
        </main>
      </div>
    </div>
  )
}
