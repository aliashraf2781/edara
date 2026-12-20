import { useWatch, type UseFormReturn } from 'react-hook-form'
import { validationText } from '~/lib/forms/validation.i18n'
import { useDict } from '~/lib/i18n/use-dict'
import { FormAlert } from '~/ui/form-alert'
import { TextField } from '~/ui/text-field'
import { RolePicker } from './role-picker'
import type { UserFormMode, UserFormValues } from './user-form-schema'
import { globalUsersText } from './users.i18n'

interface UserFormFieldsProps {
  form: UseFormReturn<UserFormValues>
  mode: UserFormMode
  formMessage: string | null
  /** Roles can only be edited by someone who may assign them. */
  canAssignRoles: boolean
}

/** The fields the create and edit drawers share; only the password wording differs. */
export function UserFormFields({ form, mode, formMessage, canAssignRoles }: UserFormFieldsProps) {
  const text = useDict(globalUsersText)
  const v = useDict(validationText)
  const { errors } = form.formState
  const roles = useWatch({ control: form.control, name: 'roles' })
  const isCreate = mode === 'create'

  return (
    <>
      <FormAlert message={formMessage} />

      <TextField label={text.fields.name} error={errors.name?.message} required {...form.register('name')} />
      <TextField
        label={text.fields.email}
        error={errors.email?.message}
        required
        type="email"
        dir="ltr"
        autoComplete="off"
        {...form.register('email')}
      />
      <TextField
        label={isCreate ? text.fields.password : text.fields.newPassword}
        error={errors.password?.message}
        hint={isCreate ? v.passwordStrength : text.passwordOptionalHint}
        required={isCreate}
        type="password"
        dir="ltr"
        autoComplete="new-password"
        {...form.register('password')}
      />
      <TextField
        label={text.fields.passwordConfirmation}
        error={errors.password_confirmation?.message}
        required={isCreate}
        type="password"
        dir="ltr"
        autoComplete="new-password"
        {...form.register('password_confirmation')}
      />

      {canAssignRoles ? (
        <>
          {isCreate ? null : <p className="text-small text-muted">{text.syncRolesBody}</p>}
          <RolePicker
            value={roles}
            onChange={(next) => form.setValue('roles', next, { shouldValidate: true, shouldDirty: true })}
            error={errors.roles?.message}
          />
        </>
      ) : null}
    </>
  )
}
