import type { ReactNode } from 'react'
import { Button } from './button'
import { Icon } from './icon'
import { useModalElement } from './use-modal-element'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  closeLabel: string
  children: ReactNode
}

export function Modal({ open, onClose, title, description, closeLabel, children }: ModalProps) {
  const { ref, onBackdropClick } = useModalElement(open, onClose)

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={onBackdropClick}
      aria-label={title}
      className="animate-dialog-in m-auto w-[calc(100%-1.5rem)] max-w-3xl rounded-card border border-line bg-surface p-0 text-ink backdrop:bg-scrim sm:w-full"
    >
      <div className="flex max-h-[85dvh] flex-col">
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
      </div>
    </dialog>
  )
}
