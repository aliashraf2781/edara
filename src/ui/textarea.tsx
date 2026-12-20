import type { TextareaHTMLAttributes } from 'react'
import { cn } from './cn'

export function Textarea({
  className,
  rows = 3,
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...rest}
      rows={rows}
      className={cn(
        'w-full rounded-input border bg-input px-3.5 py-3 text-[16px] text-ink sm:text-body',
        'outline-none transition-[border-color,box-shadow] duration-120 ease-out',
        rest['aria-invalid'] === true
          ? 'border-danger focus:border-danger focus:shadow-ring-danger'
          : 'border-line hover:border-line-strong focus:border-primary focus:shadow-ring',
        className,
      )}
    />
  )
}
