import { cn } from './cn'

export const controlClass = (invalid?: boolean, className?: string) =>
  cn(
    'h-11 w-full rounded-input border bg-input px-3.5 text-[16px] text-ink sm:text-body',
    'outline-none transition-[border-color,box-shadow] duration-120 ease-out',
    'disabled:cursor-not-allowed disabled:bg-muted-surface disabled:text-muted',
    invalid
      ? 'border-danger focus:border-danger focus:shadow-ring-danger'
      : 'border-line hover:border-line-strong focus:border-primary focus:shadow-ring',
    className,
  )
