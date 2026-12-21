import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { applyFieldErrors } from '~/lib/forms/apply-field-errors'
import { validationText } from '~/lib/forms/validation.i18n'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Drawer } from '~/ui/drawer'
import { useToast } from '~/ui/toast'
import { adminText } from '~/portals/admin/admin.i18n'
import { PERMISSION } from '~/portals/admin/api/permissions'
import { useCreateGlobalUser } from '~/portals/admin/api/users'
import { useAdminSession } from '~/portals/admin/auth/session-context'
import { makeUserSchema, USER_FORM_FIELDS, type UserFormValues } from './user-form-schema'
import { UserFormFields } from './user-form-fields'
import { globalUsersText } from './users.i18n'

const EMPTY_USER: UserFormValues = { name: '', email: '', password: '', password_confirmation: '', roles: [] }
const FORM_ID = 'create-global-user'

export function CreateUserDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  // Fields read RHF's in-place formState; the compiler would cache them and hide errors.
  'use no memo'
  const text = useDict(globalUsersText)
  const shell = useDict(adminText)
  const v = useDict(validationText)
  const { notify } = useToast()
  const createUser = useCreateGlobalUser()
  const canAssignRoles = useAdminSession().can(PERMISSION.assignGlobalRole)
  const [formMessage, setFormMessage] = useState<string | null>(null)
  const form = useForm<UserFormValues>({
    resolver: zodResolver(makeUserSchema(v, 'create')),
    defaultValues: EMPTY_USER,
  })

  const close = () => {
    form.reset()
    setFormMessage(null)
    onClose()
  }

  const onSubmit = form.handleSubmit(async ({ roles, ...rest }) => {
    setFormMessage(null)
    try {
      await createUser.mutateAsync({
        ...rest,
        name: rest.name.trim(),
        ...(canAssignRoles && roles.length > 0 ? { roles } : {}),
      })
      notify('success', text.created)
      close()
    } catch (error) {
      const failure = applyFieldErrors(error, form.setError, USER_FORM_FIELDS, shell.error.title)
      setFormMessage(failure.formMessage)
    }
  })

  return (
    <Drawer
      open={open}
      onClose={close}
      title={text.createTitle}
      description={text.createBody}
      closeLabel={shell.common.close}
      footer={
        <>
          <Button onClick={close}>{shell.common.cancel}</Button>
          <Button type="submit" form={FORM_ID} variant="primary" loading={form.formState.isSubmitting}>
            {shell.common.create}
          </Button>
        </>
      }
    >
      <form id={FORM_ID} noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
        <UserFormFields form={form} mode="create" formMessage={formMessage} canAssignRoles={canAssignRoles} />
      </form>
    </Drawer>
  )
}
