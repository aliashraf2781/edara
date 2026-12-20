import { useDict } from '~/lib/i18n/use-dict'
import { yearLabel } from '~/portals/school/api/use-options'
import { schoolText } from '~/portals/school/school.i18n'
import { Checkbox } from '~/ui/checkbox'
import { Field } from '~/ui/field'
import { Select } from '~/ui/select'
import { importsText } from './imports.i18n'
import type { TermSelection } from './use-term-selection'
import type { UploadForm } from './use-upload-form'

interface TermPickerProps {
  form: UploadForm
  selection: TermSelection
  isUploading: boolean
}

export function TermPicker({ form, selection, isUploading }: TermPickerProps) {
  const text = useDict(importsText)
  const shell = useDict(schoolText)
  const { currentYear, termOptions, termRequired } = selection

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:max-w-md">
        <Field
          label={shell.pickers.term}
          hint={currentYear ? text.currentYear(yearLabel(currentYear)) : text.termHint}
          required={termRequired}
        >
          {(props) => (
            <Select
              {...props}
              value={form.termId}
              onChange={(event) => form.setTermId(event.target.value)}
              options={termOptions}
              // A real empty slot, so an unpicked term never looks picked.
              placeholder={shell.pickers.pickTerm}
              disabled={isUploading || form.allTerms}
            />
          )}
        </Field>
      </div>

      <Checkbox
        label={text.allTermsLabel}
        description={text.allTermsHint}
        checked={form.allTerms}
        disabled={isUploading}
        onChange={(event) => form.pickAllTerms(event.target.checked)}
        className="max-w-prose"
      />
    </>
  )
}
