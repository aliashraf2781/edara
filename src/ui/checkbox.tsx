import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from './cn'
import { Icon } from './icon'

type CheckboxProps = InputHTMLAttributes<HTMLInputElement> & {
  label: ReactNode
  description?: string
}

export function Checkbox({ label, description, className, ...rest }: CheckboxProps) {
  return (
    <label
      className={cn(
        'group flex min-h-11 cursor-pointer items-start gap-3 py-1.5',
        rest.disabled && 'cursor-not-allowed opacity-45',
        className,
      )}
    >
      <span className="relative mt-0.5 flex shrink-0">
        <input {...rest} type="checkbox" className="sr-only" />
        <span
          className={cn(
            'flex size-5 items-center justify-center rounded-[5px] border border-line-strong bg-input',
            'transition-colors duration-120 ease-out',
            'group-has-checked:border-primary group-has-checked:bg-primary',
            'group-has-focus-visible:border-primary group-has-focus-visible:shadow-ring',
          )}
        >
          <Icon name="check" className="size-3.5 text-primary-foreground opacity-0 group-has-checked:opacity-100" />
        </span>
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-body text-ink">{label}</span>
        {description ? <span className="text-small text-muted">{description}</span> : null}
      </span>
    </label>
  )
}
