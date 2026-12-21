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
import { useCreateStaff, useUpdateStaff } from '~/portals/school/api/staff'
import type { SchoolUser } from '~/portals/school/api/types'
import { schoolText } from '~/portals/school/school.i18n'
import { emptyStaffForm, filledOptionals, makeStaffSchema, STAFF_FORM_FIELDS, staffToForm, type StaffForm } from './staff-form'
import { StaffFormFields } from './staff-form-fields'
import { staffText } from './staff.i18n'

const FORM_ID = 'staff-form'

interface StaffDrawerProps {
  open: boolean
  /** Null creates a new account. */
  staff: SchoolUser | null
  onClose: () => void
}

export function StaffDrawer({ open, staff, onClose }: StaffDrawerProps) {
  // Fields read RHF's in-place formState; the compiler would cache them and hide errors.
  'use no memo'
  const text = useDict(staffText)
  const shell = useDict(schoolText)
  const v = useDict(validationText)
  const { notify } = useToast()
  const createStaff = useCreateStaff()
  const updateStaff = useUpdateStaff()
  const [formMessage, setFormMessage] = useState<string | null>(null)
  const creating = staff === null

  const form = useForm<StaffForm>({
    resolver: zodResolver(makeStaffSchema(v, creating)),
    defaultValues: emptyStaffForm(),
  })
  const { reset } = form

  useEffect(() => {
    if (open) reset(staffToForm(staff))
  }, [open, staff, reset])

  const onSubmit = form.handleSubmit(async (values) => {
    setFormMessage(null)
    try {
      if (staff) {
        await updateStaff.mutateAsync({
          id: staff.id,
          name: values.name,
          status: values.status,
          ...filledOptionals(values),
          ...(values.password === '' ? {} : { password: values.password }),
        })
        notify('success', text.saved)
      } else {
        await createStaff.mutateAsync({ name: values.name, email: values.email, password: values.password })
        notify('success', text.created)
      }
      onClose()
    } catch (error) {
      setFormMessage(applyFieldErrors(error, form.setError, STAFF_FORM_FIELDS, shell.error.title).formMessage)
    }
  })

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={creating ? text.createTitle : text.editTitle}
      description={creating ? text.noVerification : undefined}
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
        <StaffFormFields form={form} creating={creating} />
      </form>
    </Drawer>
  )
}
