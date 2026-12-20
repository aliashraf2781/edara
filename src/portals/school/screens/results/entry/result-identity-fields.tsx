import { useWatch, type UseFormReturn } from 'react-hook-form'
import { useDict } from '~/lib/i18n/use-dict'
import { InfoNote } from '~/ui/info-note'
import { SelectField } from '~/ui/select-field'
import { TextField } from '~/ui/text-field'
import { useSubjectOptions } from '~/portals/school/api/use-options'
import { GradeField, TermField } from '~/portals/school/components/term-grade-fields'
import { schoolText } from '~/portals/school/school.i18n'
import { resultsText } from '../results.i18n'
import type { ResultForm } from './result-form'

interface ResultIdentityFieldsProps {
  form: UseFormReturn<ResultForm>
  /** Scopes the subject picker only — the saved result carries no grade field. */
  gradeId: string
  onGradeChange: (gradeId: string) => void
}

/** Who and what the mark is for: enrollment, subject, term. */
export function ResultIdentityFields({ form, gradeId, onGradeChange }: ResultIdentityFieldsProps) {
  const text = useDict(resultsText)
  const shell = useDict(schoolText)
  const subjects = useSubjectOptions(gradeId || undefined)
  const termId = useWatch({ control: form.control, name: 'exam_period_id' })
  const { errors } = form.formState

  return (
    <>
      {/* Says plainly that this overwrites an existing draft, rather than
          letting duplicate-prevention look like magic. */}
      <InfoNote>{text.upsertNotice}</InfoNote>

      <TextField
        numeral
        label={text.fields.enrollment}
        hint={text.fields.enrollmentHint}
        error={errors.student_enrollment_id?.message}
        required
        {...form.register('student_enrollment_id')}
      />

      <GradeField
        value={gradeId}
        onChange={(value) => {
          onGradeChange(value)
          form.setValue('subject_id', '', { shouldValidate: true })
        }}
        placeholder={shell.pickers.pickGrade}
      />

      <SelectField
        label={text.fields.subject}
        error={errors.subject_id?.message}
        required
        options={subjects}
        placeholder={shell.common.none}
        {...form.register('subject_id')}
      />

      <TermField
        value={termId}
        onChange={(value) => form.setValue('exam_period_id', value, { shouldValidate: true })}
        error={errors.exam_period_id?.message}
        required
      />
    </>
  )
}
