import { useWatch, type UseFormReturn } from 'react-hook-form'
import { useDict } from '~/lib/i18n/use-dict'
import { SelectField } from '~/ui/select-field'
import { TextField } from '~/ui/text-field'
import { useGradeOptions, useStageOptions } from '~/portals/school/api/use-options'
import { academicsText } from './academics.i18n'
import { GRADING_TYPES, VERDICT_MODE_CHOICES, type SubjectFormValues } from './subject-form'

type SubjectFormApi = UseFormReturn<SubjectFormValues, unknown, SubjectFormValues>

interface SubjectFieldsProps {
  form: SubjectFormApi
  isEditing: boolean
}

export function SubjectFields({ form, isEditing }: SubjectFieldsProps) {
  // Fields read RHF's in-place formState; the compiler would cache them and hide errors.
  'use no memo'
  const text = useDict(academicsText)
  const grades = useGradeOptions()
  const stages = useStageOptions()
  const { errors } = form.formState

  return (
    <>
      <TextField
        label={text.fields.name}
        hint={isEditing ? text.nameLockedHint : undefined}
        error={errors.name?.message}
        required
        disabled={isEditing}
        {...form.register('name')}
      />
      <SelectField
        label={text.fields.grade}
        error={errors.grade_id?.message}
        required
        options={grades}
        placeholder={text.pickGrade}
        disabled={isEditing}
        {...form.register('grade_id')}
      />
      <SelectField
        label={text.fields.stage}
        error={errors.educational_stage_id?.message}
        options={stages}
        placeholder={text.pickStage}
        {...form.register('educational_stage_id')}
      />
      <SelectField
        label={text.fields.gradingType}
        hint={text.gradingTypeHint}
        error={errors.grading_type?.message}
        required
        options={GRADING_TYPES.map((value) => ({ value, label: text.gradingTypes[value] }))}
        {...form.register('grading_type')}
      />
      <SelectField
        label={text.fields.verdictMode}
        hint={text.verdictModeHint}
        error={errors.verdict_mode?.message}
        options={VERDICT_MODE_CHOICES.map((value) => ({ value, label: text.verdictModes[value] }))}
        {...form.register('verdict_mode')}
      />
      <ScoreFields form={form} />
    </>
  )
}

/**
 * Its own component so `useWatch` follows the rules of hooks — `renderFields`
 * is a render prop, not a component itself.
 */
function ScoreFields({ form }: { form: SubjectFormApi }) {
  const text = useDict(academicsText)
  const gradingType = useWatch({ control: form.control, name: 'grading_type' })
  const { errors } = form.formState
  if (gradingType !== 'numeric') return null

  return (
    <>
      <TextField
        numeral
        label={text.fields.maxScore}
        error={errors.max_score?.message}
        required
        type="number"
        min={1}
        {...form.register('max_score')}
      />
      <TextField
        numeral
        label={text.fields.passScore}
        error={errors.pass_score?.message}
        required
        type="number"
        min={0}
        {...form.register('pass_score')}
      />
    </>
  )
}
