import { z } from 'zod'
import { STRONG_PASSWORD, type ValidationText } from '~/lib/forms/validation.i18n'
import type { SchoolUser } from '~/portals/school/api/types'

export const STAFF_FORM_FIELDS = ['name', 'email', 'password', 'phone', 'employee_code', 'national_id', 'status'] as const

export const makeStaffSchema = (v: ValidationText, creating: boolean) =>
  z.object({
    name: z.string().trim().min(1, v.required),
    email: creating ? z.email(v.email) : z.string(),
    // Optional when editing: blank means "keep the current password".
    password: creating
      ? z.string().regex(STRONG_PASSWORD, v.passwordStrength)
      : z.union([z.literal(''), z.string().regex(STRONG_PASSWORD, v.passwordStrength)]),
    phone: z.string().trim(),
    employee_code: z.string().trim(),
    national_id: z.string().trim(),
    status: z.enum(['active', 'suspended']),
  })

export type StaffForm = z.infer<ReturnType<typeof makeStaffSchema>>

export const emptyStaffForm = (): StaffForm => ({
  name: '',
  email: '',
  password: '',
  phone: '',
  employee_code: '',
  national_id: '',
  status: 'active',
})

export const staffToForm = (staff: SchoolUser | null): StaffForm =>
  staff
    ? { ...emptyStaffForm(), name: staff.name, email: staff.email, phone: staff.phone ?? '', status: staff.status }
    : emptyStaffForm()

/** Only the optional fields the officer actually filled in; the API rejects blanks. */
export const filledOptionals = (values: StaffForm) =>
  Object.fromEntries(
    Object.entries({
      phone: values.phone,
      employee_code: values.employee_code,
      national_id: values.national_id,
    }).filter(([, value]) => value !== ''),
  )
