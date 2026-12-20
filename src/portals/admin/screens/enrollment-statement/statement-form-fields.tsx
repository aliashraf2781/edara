import { useDict } from '~/lib/i18n/use-dict'
import { SelectField } from '~/ui/select-field'
import { TextField } from '~/ui/text-field'
import { DateField } from '../print/date-field'
import { yearOptions } from '../print/date-options'
import { statementText } from './enrollment-statement.i18n'
import type { StatementDetails } from './statement-details'

interface StatementFormFieldsProps {
  values: StatementDetails
  onChange: (key: keyof StatementDetails, value: string) => void
}

export function StatementFormFields({ values, onChange }: StatementFormFieldsProps) {
  const text = useDict(statementText).dialog
  const partLabels = { day: text.day, month: text.month, year: text.year }
  const textField = (key: keyof StatementDetails, label: string, placeholder?: string) => (
    <TextField
      label={label}
      value={values[key]}
      onChange={(event) => onChange(key, event.target.value)}
      placeholder={placeholder}
    />
  )
  const numeralField = (key: keyof StatementDetails, label: string, inputMode: 'numeric' | 'decimal' = 'numeric') => (
    <TextField
      numeral
      label={label}
      value={values[key]}
      onChange={(event) => onChange(key, event.target.value)}
      inputMode={inputMode}
    />
  )

  return (
    <>
      <h3 className="text-body font-semibold text-ink">{text.studentSection}</h3>

      {textField('studentName', text.studentName)}
      {textField('schoolName', text.schoolName)}

      <div className="grid gap-4 sm:grid-cols-2">
        {textField('grade', text.grade, text.gradePlaceholder)}
        {numeralField('registrationNo', text.registrationNo)}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          label={text.yearFrom}
          value={values.yearFrom}
          onChange={(event) => onChange('yearFrom', event.target.value)}
          options={yearOptions('full', values.yearFrom)}
          placeholder={text.year}
        />
        <SelectField
          label={text.yearTo}
          value={values.yearTo}
          onChange={(event) => onChange('yearTo', event.target.value)}
          options={yearOptions('full', values.yearTo)}
          placeholder={text.year}
        />
      </div>

      <h3 className="mt-2 text-body font-semibold text-ink">{text.issueSection}</h3>

      <DateField
        prefix="issue"
        label={text.issueDate}
        hint={text.issueDateHint}
        values={values}
        onChange={onChange}
        yearMode="full"
        partLabels={partLabels}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {numeralField('transferNumber', text.transferNumber)}
        {numeralField('amount', text.amount, 'decimal')}
      </div>

      <DateField
        prefix="transfer"
        label={text.transferDate}
        values={values}
        onChange={onChange}
        yearMode="full"
        partLabels={partLabels}
      />

      {textField('submittedTo', text.submittedTo, text.submittedToPlaceholder)}
    </>
  )
}
