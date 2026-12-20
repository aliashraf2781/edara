import type { ComponentProps } from 'react'
import { Field } from './field'
import { Select } from './select'

interface SelectFieldProps extends Omit<ComponentProps<typeof Select>, 'id'> {
  label: string
  hint?: string
  error?: string
  required?: boolean
}

/** A labelled dropdown: the one shape for every pick-from-a-list field. */
export function SelectField({ label, hint, error, required, ...selectProps }: SelectFieldProps) {
  return (
    <Field label={label} hint={hint} error={error} required={required}>
      {(props) => <Select {...props} {...selectProps} />}
    </Field>
  )
}
