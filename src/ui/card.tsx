import type { ReactNode } from 'react'
import { cn } from './cn'

export type CardVariant = 'standard' | 'interactive' | 'inverted' | 'featured' | 'compact'

const VARIANTS: Record<CardVariant, string> = {
  standard: 'rounded-card bg-surface text-ink',
  interactive:
    'rounded-card bg-surface text-ink transition-colors duration-120 ease-out hover:bg-surface-hover',
  inverted: 'rounded-featured bg-inverted text-inverted-foreground',
  featured:
    'relative overflow-hidden rounded-featured bg-surface text-ink before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-accent',
  compact: 'rounded-compact bg-surface text-ink',
}

interface CardProps {
  variant?: CardVariant
  className?: string
  children: ReactNode
}

export function Card({ variant = 'standard', className, children }: CardProps) {
  return <section className={cn(VARIANTS[variant], className)}>{children}</section>
}

interface CardHeaderProps {
  title: string
  action?: ReactNode
  className?: string
}

export function CardHeader({ title, action, className }: CardHeaderProps) {
  return (
    <header
      className={cn(
        'flex flex-wrap items-center justify-between gap-4 border-b border-line/60 px-6 py-5',
        className,
      )}
    >
      <h2 className="text-h2 font-semibold text-ink">{title}</h2>
      {action}
    </header>
  )
}

export function CardBody({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('p-6', className)}>{children}</div>
}
