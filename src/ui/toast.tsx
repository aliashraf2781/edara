import { createContext, use, useState, type ReactNode } from 'react'
import { isApiError } from '~/lib/api/error'
import { cn } from './cn'
import { Icon, type IconName } from './icon'

const DISMISS_MS = 4000

export type ToastTone = 'success' | 'danger' | 'info'

type Toast = { id: number; tone: ToastTone; message: string }

interface ToastContextValue {
  notify: (tone: ToastTone, message: string) => void
  notifyError: (error: unknown, fallback: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const TONE_ICON: Record<ToastTone, IconName> = {
  success: 'check',
  danger: 'alert',
  info: 'info',
}

const TONE_CLASS: Record<ToastTone, string> = {
  success: 'bg-accent text-accent-foreground',
  danger: 'bg-danger text-primary-foreground',
  info: 'bg-info text-primary-foreground',
}

let nextId = 0

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<readonly Toast[]>([])

  const notify = (tone: ToastTone, message: string) => {
    const id = nextId++
    setToasts((current) => [...current, { id, tone, message }])
    setTimeout(() => setToasts((current) => current.filter((item) => item.id !== id)), DISMISS_MS)
  }

  const notifyError = (error: unknown, fallback: string) => {
    notify('danger', isApiError(error) ? error.message : fallback)
  }

  return (
    <ToastContext value={{ notify, notifyError }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed inset-x-4 bottom-6 z-50 flex flex-col gap-2 sm:inset-x-auto sm:start-6 sm:max-w-md"
      >
        {toasts.map((toast) => (
          <p
            key={toast.id}
            className="animate-toast-in pointer-events-auto flex items-center gap-3 rounded-compact border border-inverted-muted/20 bg-inverted px-4 py-3 text-small font-medium text-inverted-foreground"
          >
            <span className={cn('flex size-6 shrink-0 items-center justify-center rounded-pill', TONE_CLASS[toast.tone])}>
              <Icon name={TONE_ICON[toast.tone]} className="size-3.5" />
            </span>
            <span className="min-w-0 flex-1">{toast.message}</span>
          </p>
        ))}
      </div>
    </ToastContext>
  )
}

export function useToast(): ToastContextValue {
  const value = use(ToastContext)
  if (!value) throw new Error('useToast must be used inside <ToastProvider>')
  return value
}
