import type { FieldControlProps } from '~/ui/field'
import { Select } from '~/ui/select'
import { DAY_OPTIONS, MONTH_OPTIONS, yearOptions, type YearMode } from './date-options'

export type DateParts = { day: string; month: string; year: string }
type DatePart = keyof DateParts

interface DateSelectsProps {
  fieldProps: FieldControlProps
  value: DateParts
  onChange: (part: DatePart, value: string) => void
  yearMode: YearMode
  labels: Record<DatePart, string>
  autoFocus?: boolean
}

/** Day / month / year dropdowns, always left-to-right so the date reads the same in Arabic. */
export function DateSelects({ fieldProps, value, onChange, yearMode, labels, autoFocus }: DateSelectsProps) {
  return (
    <div className="flex items-center gap-2" dir="ltr">
      <div className="w-24">
        <Select
          {...fieldProps}
          value={value.day}
          onChange={(event) => onChange('day', event.target.value)}
          aria-label={labels.day}
          options={DAY_OPTIONS}
          autoFocus={autoFocus}
        />
      </div>
      <span className="text-muted">/</span>
      <div className="w-24">
        <Select
          value={value.month}
          onChange={(event) => onChange('month', event.target.value)}
          aria-label={labels.month}
          options={MONTH_OPTIONS}
        />
      </div>
      <span className="text-muted">{yearMode === 'short' ? '/ 20' : '/'}</span>
      <div className={yearMode === 'full' ? 'w-28' : 'w-24'}>
        <Select
          value={value.year}
          onChange={(event) => onChange('year', event.target.value)}
          aria-label={labels.year}
          options={yearOptions(yearMode, value.year)}
        />
      </div>
    </div>
  )
}
