import { Field } from '~/ui/field'
import type { YearMode } from './date-options'
import { DateSelects } from './date-selects'

type DateKey<P extends string> = `${P}Day` | `${P}Month` | `${P}Year`

const PART_SUFFIX = { day: 'Day', month: 'Month', year: 'Year' } as const

interface DateFieldProps<P extends string> {
  /** Key prefix in `values`: `issue` reads `issueDay`, `issueMonth`, `issueYear`. */
  prefix: P
  label: string
  hint?: string
  values: Record<DateKey<P>, string>
  onChange: (key: DateKey<P>, value: string) => void
  yearMode: YearMode
  /** day / month / year labels for the three dropdowns. */
  partLabels: { day: string; month: string; year: string }
  autoFocus?: boolean
}

/** A labelled day / month / year picker over three flat string fields. */
export function DateField<P extends string>({
  prefix,
  label,
  hint,
  values,
  onChange,
  yearMode,
  partLabels,
  autoFocus,
}: DateFieldProps<P>) {
  const keyOf = (part: keyof typeof PART_SUFFIX) => `${prefix}${PART_SUFFIX[part]}` as DateKey<P>

  return (
    <Field label={label} hint={hint}>
      {(props) => (
        <DateSelects
          fieldProps={props}
          value={{ day: values[keyOf('day')], month: values[keyOf('month')], year: values[keyOf('year')] }}
          onChange={(part, value) => onChange(keyOf(part), value)}
          yearMode={yearMode}
          labels={partLabels}
          autoFocus={autoFocus}
        />
      )}
    </Field>
  )
}
