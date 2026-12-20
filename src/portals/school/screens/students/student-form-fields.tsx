import type { UseFormReturn } from 'react-hook-form'
import { useDict } from '~/lib/i18n/use-dict'
import { SelectField } from '~/ui/select-field'
import { TextField } from '~/ui/text-field'
import type { StudentForm } from './student-form'
import { studentsText } from './students.i18n'

export function StudentFormFields({ form }: { form: UseFormReturn<StudentForm> }) {
  const text = useDict(studentsText)
  const { errors } = form.formState

  return (
    <>
      <TextField
        numeral
        label={text.fields.studentCode}
        error={errors.student_code?.message}
        required
        autoComplete="off"
        {...form.register('student_code')}
      />
      <TextField
        numeral
        label={text.fields.nationalId}
        error={errors.national_id?.message}
        inputMode="numeric"
        {...form.register('national_id')}
      />
      <TextField label={text.fields.firstName} error={errors.first_name?.message} required {...form.register('first_name')} />
      <TextField label={text.fields.fatherName} error={errors.father_name?.message} {...form.register('father_name')} />
      <TextField label={text.fields.familyName} error={errors.family_name?.message} {...form.register('family_name')} />
      <SelectField
        label={text.fields.gender}
        error={errors.gender?.message}
        required
        options={[
          { value: 'male', label: text.genders.male },
          { value: 'female', label: text.genders.female },
        ]}
        {...form.register('gender')}
      />
      <TextField
        label={text.fields.birthDate}
        error={errors.birth_date?.message}
        type="date"
        dir="ltr"
        {...form.register('birth_date')}
      />
      <TextField label={text.fields.guardianName} error={errors.guardian_name?.message} {...form.register('guardian_name')} />
      <TextField
        label={text.fields.guardianPhone}
        error={errors.guardian_phone?.message}
        type="tel"
        dir="ltr"
        {...form.register('guardian_phone')}
      />
    </>
  )
}
