import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { applyFieldErrors } from '~/lib/forms/apply-field-errors'
import { validationText } from '~/lib/forms/validation.i18n'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Drawer } from '~/ui/drawer'
import { FormAlert } from '~/ui/form-alert'
import { useToast } from '~/ui/toast'
import { useSaveResult } from '~/portals/school/api/results'
import { useSubjects } from '~/portals/school/api/use-options'
import { schoolText } from '~/portals/school/school.i18n'
import { EditContextSummary } from './entry/edit-context-summary'
import { toResultDraft, validateMarks } from './entry/result-draft'
import {
  makeResultSchema,
  RESULT_FORM_FIELDS,
  valuesFromEditContext,
  type ResultEditContext,
  type ResultForm,
} from './entry/result-form'
import { ResultIdentityFields } from './entry/result-identity-fields'
import { ResultMarkFields } from './entry/result-mark-fields'
import { resultsText } from './results.i18n'

export type { ResultEditContext }

interface ResultEntryDrawerProps {
  open: boolean
  onClose: () => void
  editContext?: ResultEditContext
}

export function ResultEntryDrawer({ open, onClose, editContext }: ResultEntryDrawerProps) {
  // Fields read RHF's in-place formState; the compiler would cache them and hide errors.
  'use no memo'
  const text = useDict(resultsText)
  const shell = useDict(schoolText)
  const v = useDict(validationText)
  const { notify } = useToast()
  const saveResult = useSaveResult()
  const [formMessage, setFormMessage] = useState<string | null>(null)
  const [gradeId, setGradeId] = useState('')
  const subjectList = useSubjects(gradeId || undefined)

  const form = useForm<ResultForm>({
    resolver: zodResolver(makeResultSchema(v)),
    defaultValues: valuesFromEditContext(editContext),
  })
  const { reset } = form

  // The drawer stays mounted between opens (only its visibility toggles), so
  // the form's defaultValues apply once; without this, reopening to fix a
  // different cell would keep showing the first one's values.
  useEffect(() => {
    if (open) reset(valuesFromEditContext(editContext))
  }, [open, editContext, reset])

  const isAbsent = useWatch({ control: form.control, name: 'is_absent' })
  const subjectId = useWatch({ control: form.control, name: 'subject_id' })
  const selectedSubject = subjectList.data?.find((subject) => subject.id === subjectId)
  const isQualitative = editContext
    ? editContext.gradingType === 'qualitative'
    : selectedSubject?.grading_type === 'qualitative'

  const onSubmit = form.handleSubmit(async (values) => {
    setFormMessage(null)
    const markError = validateMarks(values, isQualitative, v)
    if (markError) return form.setError(markError.field, { message: markError.message })

    try {
      await saveResult.mutateAsync(toResultDraft(values, isQualitative))
      notify('success', text.saved)
      form.reset()
      setGradeId('')
      onClose()
    } catch (error) {
      setFormMessage(applyFieldErrors(error, form.setError, RESULT_FORM_FIELDS, shell.error.title).formMessage)
    }
  })

  // Two instances render side by side (the blank "new result" one and the
  // edit one); distinct ids keep each footer button submitting its own form.
  const formId = editContext ? 'result-form-edit' : 'result-form-new'

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={editContext ? text.editTitle : text.entryTitle}
      description={editContext ? text.editDescription : text.entryDescription}
      closeLabel={shell.common.close}
      footer={
        <>
          <Button onClick={onClose}>{shell.common.cancel}</Button>
          <Button type="submit" form={formId} variant="primary" loading={form.formState.isSubmitting}>
            {shell.common.save}
          </Button>
        </>
      }
    >
      <form id={formId} noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
        <FormAlert message={formMessage} />
        {editContext ? (
          <EditContextSummary context={editContext} />
        ) : (
          <ResultIdentityFields form={form} gradeId={gradeId} onGradeChange={setGradeId} />
        )}
        <ResultMarkFields form={form} isQualitative={isQualitative} isAbsent={isAbsent} />
      </form>
    </Drawer>
  )
}
