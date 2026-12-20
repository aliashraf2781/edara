import type { ChangeEvent, InputHTMLAttributes } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { cn } from './cn'
import { controlsText } from './controls.i18n'
import { Icon } from './icon'

type SearchInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string
}

export function SearchInput({ label, className, value, onChange, ...rest }: SearchInputProps) {
  const text = useDict(controlsText)
  const hasValue = typeof value === 'string' && value.length > 0 && Boolean(onChange)

  const handleClear = () => {
    if (!onChange) return
    const synthetic = {
      target: { value: '' },
      currentTarget: { value: '' },
    } as ChangeEvent<HTMLInputElement>
    onChange(synthetic)
  }

  return (
    <div className={cn('relative flex w-full min-w-0 items-center sm:min-w-64', className)}>
      <Icon name="search" className="pointer-events-none absolute inset-s-4 size-4 text-muted" />
      <input
        {...rest}
        type="search"
        value={value}
        onChange={onChange}
        aria-label={label}
        placeholder={rest.placeholder ?? label}
        className={cn(
          'h-11 w-full rounded-card border border-line bg-input ps-11 text-[16px] text-ink sm:text-body',
          hasValue ? 'pe-11' : 'pe-4',
          'outline-none transition-[border-color,box-shadow] duration-120 ease-out',
          'hover:border-line-strong focus:border-primary focus:shadow-ring',
        )}
      />
      {hasValue ? (
        <button
          type="button"
          onClick={handleClear}
          aria-label={text.clearSearch}
          className="absolute inset-e-1.5 flex size-8 items-center justify-center rounded-pill text-muted transition-colors duration-120 ease-out hover:bg-sunken hover:text-ink"
        >
          <Icon name="close" className="size-4" />
        </button>
      ) : null}
    </div>
  )
}
