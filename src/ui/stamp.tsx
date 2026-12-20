import { cn } from './cn'

export type StampTone =
  | 'neutral'
  | 'info'
  | 'attention'
  | 'success'
  | 'danger'
  | 'mint'
  | 'outline'
  | 'sealed'

const TONES: Record<StampTone, string> = {
  neutral: 'bg-sunken text-secondary-ink',
  info: 'bg-info/12 text-info',
  attention: 'bg-attention/14 text-attention',
  success: 'bg-success/12 text-success',
  danger: 'bg-danger/12 text-danger',
  mint: 'bg-accent text-accent-foreground',
  outline: 'border border-line-strong bg-transparent text-ink',
  sealed: 'bg-primary text-primary-foreground',
}

const DOTS: Record<StampTone, string> = {
  neutral: 'bg-muted',
  info: 'bg-info',
  attention: 'bg-attention',
  success: 'bg-success',
  danger: 'bg-danger',
  mint: 'bg-accent-foreground',
  outline: 'bg-ink',
  sealed: 'bg-accent',
}

interface StampProps {
  tone: StampTone
  dot?: boolean
  children: string
  className?: string
}

export function Stamp({ tone, dot = true, children, className }: StampProps) {
  return (
    <span
      className={cn(
        'inline-flex min-h-6 items-center gap-1.5 rounded-pill px-2.5 py-0.5',
        'text-xs font-medium whitespace-nowrap',
        TONES[tone],
        className,
      )}
    >
      {dot ? <span className={cn('size-1.5 shrink-0 rounded-full', DOTS[tone])} aria-hidden="true" /> : null}
      {children}
    </span>
  )
}
