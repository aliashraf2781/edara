import { useDict } from '~/lib/i18n/use-dict'
import { SelectField } from '~/ui/select-field'
import { TextField } from '~/ui/text-field'
import type { AutoFilledSlots, IssueDetails } from '../issue-details'
import { resultsText } from '../results.i18n'
import { DateField } from '~/portals/admin/screens/print/date-field'
import { gradeOptions, yearOptions } from '~/portals/admin/screens/print/date-options'

interface IssueFormFieldsProps {
  values: IssueDetails
  onChange: (key: keyof IssueDetails, value: string) => void
  /** Slots the extract already filled stay off this form; absent means show none of them. */
  autoFilled?: AutoFilledSlots
  /** The promotion line only exists on the second term. */
  showPromotion: boolean
}

export function IssueFormFields({ values, onChange, autoFilled, showPromotion }: IssueFormFieldsProps) {
  const text = useDict(resultsText).issue
  const partLabels = { day: text.day, month: text.month, year: text.year }
  const roundOptions = [text.roundFirst, text.roundSecond].map((word) => ({
    value: word,
    label: `${text.round} ${word}`,
  }))

  return (
    <>
      {autoFilled && autoFilled.gradeOrdinal === '' ? (
        <SelectField
          label={text.grade}
          value={values.gradeOrdinal}
          onChange={(event) => onChange('gradeOrdinal', event.target.value)}
          options={gradeOptions(values.gradeOrdinal)}
          placeholder={text.grade}
        />
      ) : null}

      {autoFilled && showPromotion && autoFilled.nextOrdinal === '' ? (
        <SelectField
          label={text.nextGrade}
          value={values.nextOrdinal}
          onChange={(event) => onChange('nextOrdinal', event.target.value)}
          options={gradeOptions(values.nextOrdinal)}
          placeholder={text.nextGrade}
        />
      ) : null}

      {autoFilled ? (
        <>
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
          <TextField
            numeral
            label={text.seatNo}
            value={values.seatNo}
            onChange={(event) => onChange('seatNo', event.target.value)}
            inputMode="numeric"
          />
          <SelectField
            label={text.round}
            value={values.round}
            onChange={(event) => onChange('round', event.target.value)}
            options={roundOptions}
            placeholder={text.round}
          />
        </>
      ) : null}

      <DateField
        prefix="issue"
        label={text.issueDate}
        hint={text.issueDateHint}
        values={values}
        onChange={onChange}
        yearMode="full"
        partLabels={partLabels}
        autoFocus
      />

      <TextField
        label={text.submittedTo}
        value={values.submittedTo}
        onChange={(event) => onChange('submittedTo', event.target.value)}
        placeholder={text.submittedToPlaceholder}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          numeral
          label={text.transferNumber}
          value={values.transferNumber}
          onChange={(event) => onChange('transferNumber', event.target.value)}
          inputMode="numeric"
        />
        <TextField
          numeral
          label={text.amount}
          value={values.amount}
          onChange={(event) => onChange('amount', event.target.value)}
          inputMode="decimal"
        />
      </div>

      <DateField
        prefix="transfer"
        label={text.transferDate}
        hint={text.transferDateHint}
        values={values}
        onChange={onChange}
        yearMode="short"
        partLabels={partLabels}
      />
    </>
  )
}
