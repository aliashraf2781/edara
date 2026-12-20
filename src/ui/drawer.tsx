import type { ReactNode } from 'react'
import { useLocale } from '~/lib/i18n/locale-context'
import { Button } from './button'
import { Icon } from './icon'
import { useModalElement } from './use-modal-element'

interface DrawerProps {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  closeLabel: string
  footer?: ReactNode
  children: ReactNode
}

export function Drawer({
  open,
  onClose,
  title,
  description,
  closeLabel,
  footer,
  children,
}: DrawerProps) {
  const { direction } = useLocale()
  const { ref, onBackdropClick } = useModalElement(open, onClose)

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={onBackdropClick}
      aria-label={title}
      className={`m-0 ms-auto h-dvh max-h-dvh w-full max-w-lg border-s border-line bg-surface p-0 text-ink backdrop:bg-scrim sm:rounded-s-card ${
        direction === 'rtl' ? 'animate-drawer-in-rtl' : 'animate-drawer-in'
      }`}
    >
      <div className="flex h-full flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div className="flex min-w-0 flex-col gap-1">
            <h2 className="text-h1 font-semibold text-ink">{title}</h2>
            {description ? <p className="text-small text-muted">{description}</p> : null}
          </div>
          <Button variant="ghost" size="sm" iconOnly onClick={onClose} aria-label={closeLabel}>
            <Icon name="close" />
          </Button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>

        {footer ? (
          <footer className="flex flex-wrap items-center justify-end gap-2.5 border-t border-line px-6 py-4">
            {footer}
          </footer>
        ) : null}
      </div>
    </dialog>
  )
}
