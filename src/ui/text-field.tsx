import type { ComponentProps } from 'react'
import { Field } from './field'
import { NumeralInput, TextInput } from './text-input'

interface TextFieldProps extends Omit<ComponentProps<'input'>, 'id'> {
  label: string
  hint?: string
  error?: string
  /** Codes and amounts: left-to-right, set in mono. */
  numeral?: boolean
}

/** A labelled single-line input. */
export function TextField({ label, hint, error, required, numeral = false, ...inputProps }: TextFieldProps) {
  const Input = numeral ? NumeralInput : TextInput
  return (
    <Field label={label} hint={hint} error={error} required={required}>
      {(props) => <Input {...props} {...inputProps} />}
    </Field>
  )
}
