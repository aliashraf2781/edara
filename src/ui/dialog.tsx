import type { ReactNode } from 'react'
import { Button } from './button'
import { cn } from './cn'
import { useModalElement } from './use-modal-element'

interface DialogProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  footer: ReactNode
  busy?: boolean
  wide?: boolean
}

export function Dialog({ open, onClose, title, children, footer, busy = false, wide = false }: DialogProps) {
  const { ref, onBackdropClick } = useModalElement(open, onClose)

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={busy ? undefined : onClose}
      onCancel={busy ? (event) => event.preventDefault() : undefined}
      onClick={busy ? undefined : onBackdropClick}
      className={cn(
        'animate-dialog-in m-auto w-[calc(100%-2rem)] rounded-card',
        wide ? 'max-w-3xl overflow-visible' : 'max-w-md',
        'border border-line bg-surface p-0 text-ink backdrop:bg-scrim sm:w-full',
      )}
    >
      <div className="flex flex-col gap-5 p-6">
        <h2 className="text-h1 font-semibold text-ink">{title}</h2>
        <div className="flex flex-col gap-3 text-body text-secondary-ink">{children}</div>
        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">{footer}</div>
      </div>
    </dialog>
  )
}

interface ConfirmDialogProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  consequence: string
  confirmLabel: string
  cancelLabel: string
  destructive?: boolean
  loading?: boolean
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  consequence,
  confirmLabel,
  cancelLabel,
  destructive = false,
  loading = false,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      busy={loading}
      footer={
        <>
          <Button onClick={onClose} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button variant="primary" destructive={destructive} loading={loading} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p>{consequence}</p>
    </Dialog>
  )
}
