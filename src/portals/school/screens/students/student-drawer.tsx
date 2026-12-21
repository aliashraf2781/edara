import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { applyFieldErrors } from '~/lib/forms/apply-field-errors'
import { validationText } from '~/lib/forms/validation.i18n'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Drawer } from '~/ui/drawer'
import { FormAlert } from '~/ui/form-alert'
import { useToast } from '~/ui/toast'
import { useSaveStudent } from '~/portals/school/api/students'
import type { Student } from '~/portals/school/api/types'
import { schoolText } from '~/portals/school/school.i18n'
import {
  emptyStudentForm,
  makeStudentSchema,
  STUDENT_FORM_FIELDS,
  studentToForm,
  toStudentPayload,
  type StudentForm,
} from './student-form'
import { StudentFormFields } from './student-form-fields'
import { studentsText } from './students.i18n'

const FORM_ID = 'student-form'

interface StudentDrawerProps {
  open: boolean
  /** Null creates a new student. */
  student: Student | null
  onClose: () => void
}

export function StudentDrawer({ open, student, onClose }: StudentDrawerProps) {
  // Fields read RHF's in-place formState; the compiler would cache them and hide errors.
  'use no memo'
  const text = useDict(studentsText)
  const shell = useDict(schoolText)
  const v = useDict(validationText)
  const { notify } = useToast()
  const saveStudent = useSaveStudent()
  const [formMessage, setFormMessage] = useState<string | null>(null)
  const form = useForm<StudentForm>({
    resolver: zodResolver(makeStudentSchema(v)),
    defaultValues: emptyStudentForm(),
  })
  const { reset } = form

  useEffect(() => {
    if (open) reset(student ? studentToForm(student) : emptyStudentForm())
  }, [open, student, reset])

  const onSubmit = form.handleSubmit(async (values) => {
    setFormMessage(null)
    try {
      await saveStudent.mutateAsync({ id: student?.id ?? null, values: toStudentPayload(values) })
      notify('success', student ? text.saved : text.created)
      onClose()
    } catch (error) {
      setFormMessage(applyFieldErrors(error, form.setError, STUDENT_FORM_FIELDS, shell.error.title).formMessage)
    }
  })

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={student ? text.editTitle : text.createTitle}
      closeLabel={shell.common.close}
      footer={
        <>
          <Button onClick={onClose}>{shell.common.cancel}</Button>
          <Button type="submit" form={FORM_ID} variant="primary" loading={form.formState.isSubmitting}>
            {shell.common.save}
          </Button>
        </>
      }
    >
      <form id={FORM_ID} noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
        <FormAlert message={formMessage} />
        <StudentFormFields form={form} />
      </form>
    </Drawer>
  )
}
