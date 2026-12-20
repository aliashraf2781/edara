import type { UseFormReturn } from 'react-hook-form'
import { useDict } from '~/lib/i18n/use-dict'
import { Checkbox } from '~/ui/checkbox'
import { SelectField } from '~/ui/select-field'
import { TextField } from '~/ui/text-field'
import { QUALITATIVE_RATINGS } from '~/portals/school/api/types'
import { schoolText } from '~/portals/school/school.i18n'
import { resultsText } from '../results.i18n'
import type { ResultForm } from './result-form'

interface ResultMarkFieldsProps {
  form: UseFormReturn<ResultForm>
  isQualitative: boolean
  isAbsent: boolean
}

/** Absence, then either a rating (pass/fail subjects) or a score out of a maximum. */
export function ResultMarkFields({ form, isQualitative, isAbsent }: ResultMarkFieldsProps) {
  const text = useDict(resultsText)
  const shell = useDict(schoolText)
  const { errors } = form.formState

  return (
    <>
      <Checkbox label={text.fields.isAbsent} {...form.register('is_absent')} />

      {isQualitative ? (
        <SelectField
          label={text.fields.qualitativeRating}
          error={errors.qualitative_rating?.message}
          required={!isAbsent}
          options={QUALITATIVE_RATINGS.map((value) => ({ value, label: text.ratings[value] }))}
          placeholder={shell.common.none}
          disabled={isAbsent}
          {...form.register('qualitative_rating')}
        />
      ) : (
        <>
          <TextField
            numeral
            label={text.fields.score}
            error={errors.score?.message}
            required={!isAbsent}
            type="number"
            min={0}
            disabled={isAbsent}
            {...form.register('score')}
          />
          <TextField
            numeral
            label={text.fields.maxScore}
            error={errors.max_score?.message}
            required
            type="number"
            min={1}
            {...form.register('max_score')}
          />
        </>
      )}
    </>
  )
}
