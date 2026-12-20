import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from './cn'
import { Spinner } from './spinner'

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-primary-foreground border border-transparent hover:bg-primary-hover focus-visible:shadow-ring',
  secondary:
    'bg-sunken text-ink border border-line hover:bg-muted-surface hover:border-line-strong focus-visible:border-primary focus-visible:shadow-ring',
  accent:
    'bg-accent text-accent-foreground border border-transparent hover:bg-accent-hover focus-visible:shadow-ring',
  ghost:
    'bg-transparent text-ink border border-transparent hover:bg-sunken focus-visible:shadow-ring',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-10 sm:h-9 px-3 text-small',
  md: 'h-11 px-4 text-small font-medium',
  lg: 'h-12 px-6 text-body font-medium',
}

const ICON_SIZES: Record<ButtonSize, string> = {
  sm: 'size-10 sm:size-9 px-0',
  md: 'size-11 px-0',
  lg: 'size-12 px-0',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  destructive?: boolean
  iconOnly?: boolean
  fullWidth?: boolean
  children?: ReactNode
}

export function Button({
  variant = 'secondary',
  size = 'md',
  loading = false,
  destructive = false,
  iconOnly = false,
  fullWidth = false,
  disabled,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        'inline-flex shrink-0 items-center justify-center gap-2 rounded-control whitespace-nowrap outline-none',
        'transition-[background-color,border-color,color,transform] duration-120 ease-out active:scale-[0.98]',
        'disabled:pointer-events-none disabled:opacity-45',
        VARIANTS[variant],
        iconOnly ? ICON_SIZES[size] : SIZES[size],
        fullWidth && 'w-full',
        destructive &&
          variant === 'primary' &&
          'border-danger bg-danger text-primary-foreground hover:bg-danger/90 focus-visible:shadow-ring-danger',
        destructive && variant !== 'primary' && 'text-danger hover:bg-danger/10',
        className,
      )}
    >
      {loading ? <Spinner /> : null}
      {children}
    </button>
  )
}
