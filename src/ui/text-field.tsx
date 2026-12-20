import type { ComponentProps } from 'react'
import { Field } from './field'
import { NumeralInput, TextInput } from './text-input'

interface TextFieldProps extends Omit<ComponentProps<'input'>, 'id'> {
  label: string
  hint?: string
  error?: string
  numeral?: boolean
  revealable?: boolean
}

export function TextField({
  label,
  hint,
  error,
  required,
  numeral = false,
  revealable,
  ...inputProps
}: TextFieldProps) {
  return (
    <Field label={label} hint={hint} error={error} required={required}>
      {(props) =>
        numeral ? (
          <NumeralInput {...props} {...inputProps} />
        ) : (
          <TextInput {...props} {...inputProps} revealable={revealable} />
        )
      }
    </Field>
  )
}
