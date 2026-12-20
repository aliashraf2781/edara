import { useState, type InputHTMLAttributes } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { controlClass } from './control'
import { controlsText } from './controls.i18n'
import { DatePicker } from './date-picker'
import { Icon } from './icon'

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  revealable?: boolean
}

export function TextInput({ className, type, revealable = true, ...rest }: TextInputProps) {
  const text = useDict(controlsText)
  const [revealed, setRevealed] = useState(false)

  if (type === 'date') {
    return <DatePicker {...rest} className={className} />
  }

  if (type === 'password' && revealable) {
    return (
      <div className="relative w-full">
        <input
          {...rest}
          type={revealed ? 'text' : 'password'}
          className={controlClass(rest['aria-invalid'] === true, `pe-11 ${className ?? ''}`)}
        />
        <button
          type="button"
          onClick={() => setRevealed((current) => !current)}
          aria-label={revealed ? text.hidePassword : text.showPassword}
          aria-pressed={revealed}
          className="absolute inset-e-1 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-control text-muted transition-colors duration-120 ease-out hover:bg-sunken hover:text-ink"
        >
          <Icon name={revealed ? 'eyeOff' : 'eye'} className="size-4" />
        </button>
      </div>
    )
  }

  return (
    <input
      {...rest}
      type={type}
      className={controlClass(rest['aria-invalid'] === true, className)}
    />
  )
}

export function NumeralInput({ className, ...rest }: TextInputProps) {
  return (
    <input
      {...rest}
      dir="ltr"
      className={controlClass(rest['aria-invalid'] === true, `font-mono text-start ${className ?? ''}`)}
    />
  )
}
