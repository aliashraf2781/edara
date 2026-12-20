import type { UseFormReturn } from 'react-hook-form'
import { validationText } from '~/lib/forms/validation.i18n'
import { useDict } from '~/lib/i18n/use-dict'
import { InfoNote } from '~/ui/info-note'
import { SelectField } from '~/ui/select-field'
import { TextField } from '~/ui/text-field'
import type { StaffForm } from './staff-form'
import { staffText } from './staff.i18n'

interface StaffFormFieldsProps {
  form: UseFormReturn<StaffForm>
  creating: boolean
}

export function StaffFormFields({ form, creating }: StaffFormFieldsProps) {
  const text = useDict(staffText)
  const v = useDict(validationText)
  const { errors } = form.formState

  return (
    <>
      {creating ? <InfoNote>{text.rolesAssignedSeparately}</InfoNote> : null}

      <TextField label={text.fields.name} error={errors.name?.message} required {...form.register('name')} />

      {/* Email is set once at creation; the API does not accept it on update. */}
      {creating ? (
        <TextField
          label={text.fields.email}
          error={errors.email?.message}
          required
          type="email"
          dir="ltr"
          {...form.register('email')}
        />
      ) : null}

      <TextField
        label={text.fields.password}
        error={errors.password?.message}
        hint={creating ? v.passwordStrength : text.fields.passwordOptional}
        required={creating}
        type="password"
        dir="ltr"
        autoComplete="new-password"
        {...form.register('password')}
      />

      {/* Phone/employee code/national ID are not accepted at creation —
          they are set afterward by editing the account. */}
      {creating ? null : (
        <>
          <TextField
            label={text.fields.phone}
            error={errors.phone?.message}
            type="tel"
            dir="ltr"
            {...form.register('phone')}
          />
          <TextField
            numeral
            label={text.fields.employeeCode}
            error={errors.employee_code?.message}
            {...form.register('employee_code')}
          />
          <TextField
            numeral
            label={text.fields.nationalId}
            error={errors.national_id?.message}
            inputMode="numeric"
            {...form.register('national_id')}
          />
          <SelectField
            label={text.fields.status}
            error={errors.status?.message}
            options={[
              { value: 'active', label: text.statuses.active },
              { value: 'suspended', label: text.statuses.suspended },
            ]}
            {...form.register('status')}
          />
        </>
      )}
    </>
  )
}
