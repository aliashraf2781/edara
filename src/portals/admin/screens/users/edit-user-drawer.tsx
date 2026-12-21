import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { applyFieldErrors } from '~/lib/forms/apply-field-errors'
import { validationText } from '~/lib/forms/validation.i18n'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Drawer } from '~/ui/drawer'
import { useToast } from '~/ui/toast'
import { adminText } from '~/portals/admin/admin.i18n'
import { GLOBAL_ADMIN_ROLE, PERMISSION, SUPER_ADMIN_ROLE } from '~/portals/admin/api/permissions'
import type { GlobalUser } from '~/portals/admin/api/types'
import { useUpdateGlobalUser } from '~/portals/admin/api/users'
import { useAdminSession } from '~/portals/admin/auth/session-context'
import { diffUser } from './user-changes'
import { makeUserSchema, USER_FORM_FIELDS, type UserFormValues } from './user-form-schema'
import { UserFormFields } from './user-form-fields'
import { globalUsersText } from './users.i18n'

const ADMIN_ROLES: readonly string[] = [GLOBAL_ADMIN_ROLE, SUPER_ADMIN_ROLE]
const FORM_ID = 'edit-global-user'

const hasAdminRole = (roles: readonly string[]) => roles.some((role) => ADMIN_ROLES.includes(role))

export function EditUserDrawer({ user, onClose }: { user: GlobalUser; onClose: () => void }) {
  // Fields read RHF's in-place formState; the compiler would cache them and hide errors.
  'use no memo'
  const text = useDict(globalUsersText)
  const shell = useDict(adminText)
  const v = useDict(validationText)
  const { notify } = useToast()
  const updateUser = useUpdateGlobalUser()
  const { can, user: me } = useAdminSession()
  const canAssignRoles = can(PERMISSION.assignGlobalRole)
  const [formMessage, setFormMessage] = useState<string | null>(null)
  const form = useForm<UserFormValues>({
    resolver: zodResolver(makeUserSchema(v, 'edit')),
    defaultValues: {
      name: user.name,
      email: user.email,
      password: '',
      password_confirmation: '',
      roles: [...user.roles],
    },
  })

  const selected = useWatch({ control: form.control, name: 'roles' })
  const selfDemote = user.id === me.id && hasAdminRole(user.roles) && !hasAdminRole(selected)

  const onSubmit = form.handleSubmit(async (values) => {
    setFormMessage(null)
    const changes = diffUser(values, user, canAssignRoles)
    if (!changes) return onClose()

    try {
      await updateUser.mutateAsync(changes)
      notify('success', text.updated)
      onClose()
    } catch (error) {
      const failure = applyFieldErrors(error, form.setError, USER_FORM_FIELDS, shell.error.title)
      setFormMessage(failure.formMessage)
    }
  })

  return (
    <Drawer
      open
      onClose={onClose}
      title={text.editTitle}
      description={user.email}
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
        <UserFormFields form={form} mode="edit" formMessage={formMessage} canAssignRoles={canAssignRoles} />
        {canAssignRoles && selfDemote ? (
          <p role="alert" className="text-small text-attention">
            {text.selfDemoteWarning}
          </p>
        ) : null}
      </form>
    </Drawer>
  )
}
