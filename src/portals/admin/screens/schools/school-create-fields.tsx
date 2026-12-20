import type { UseFormReturn } from 'react-hook-form'
import { validationText } from '~/lib/forms/validation.i18n'
import { useDict } from '~/lib/i18n/use-dict'
import { TextField } from '~/ui/text-field'
import { schoolFormText } from './school-detail.i18n'
import type { CreateFormValues } from './school-form'

export function SchoolCreateFields({ form }: { form: UseFormReturn<CreateFormValues> }) {
  const text = useDict(schoolFormText).fields
  const v = useDict(validationText)
  const { errors } = form.formState

  return (
    <>
      <TextField
        label={text.name}
        error={errors.name?.message}
        required
        autoComplete="off"
        {...form.register('name')}
      />
      <TextField
        label={text.adminEmail}
        error={errors.admin_email?.message}
        hint={text.adminEmailHint}
        required
        type="email"
        dir="ltr"
        autoComplete="off"
        {...form.register('admin_email')}
      />
      <TextField
        label={text.adminPassword}
        error={errors.admin_password?.message}
        hint={v.passwordStrength}
        required
        type="password"
        dir="ltr"
        autoComplete="new-password"
        {...form.register('admin_password')}
      />
      <TextField
        label={text.adminPasswordConfirmation}
        error={errors.admin_password_confirmation?.message}
        required
        type="password"
        dir="ltr"
        autoComplete="new-password"
        {...form.register('admin_password_confirmation')}
      />
    </>
  )
}
