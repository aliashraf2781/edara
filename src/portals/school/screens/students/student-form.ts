import { z } from 'zod'
import { toDateInput } from '~/lib/format'
import type { ValidationText } from '~/lib/forms/validation.i18n'
import type { Student } from '~/portals/school/api/types'

export const STUDENT_FORM_FIELDS = [
  'student_code',
  'national_id',
  'first_name',
  'father_name',
  'family_name',
  'gender',
  'birth_date',
  'guardian_name',
  'guardian_phone',
] as const

export const makeStudentSchema = (v: ValidationText) =>
  z.object({
    student_code: z.string().trim().min(1, v.required),
    national_id: z.string().trim(),
    first_name: z.string().trim().min(1, v.required),
    father_name: z.string().trim(),
    family_name: z.string().trim(),
    gender: z.enum(['male', 'female']),
    birth_date: z.string(),
    guardian_name: z.string().trim(),
    guardian_phone: z.string().trim(),
  })

export type StudentForm = z.infer<ReturnType<typeof makeStudentSchema>>

export const emptyStudentForm = (): StudentForm => ({
  student_code: '',
  national_id: '',
  first_name: '',
  father_name: '',
  family_name: '',
  gender: 'male',
  birth_date: '',
  guardian_name: '',
  guardian_phone: '',
})

export const studentToForm = (student: Student): StudentForm => ({
  student_code: student.student_code,
  national_id: student.national_id ?? '',
  first_name: student.first_name,
  father_name: student.father_name ?? '',
  family_name: student.family_name ?? '',
  gender: student.gender,
  birth_date: toDateInput(student.birth_date),
  guardian_name: student.guardian_name ?? '',
  guardian_phone: student.guardian_phone ?? '',
})

/** Blank optional fields are dropped instead of being sent as empty strings. */
export const toStudentPayload = (values: StudentForm) => {
  const { student_code, first_name, gender, ...optional } = values
  const kept = Object.fromEntries(Object.entries(optional).filter(([, value]) => value !== ''))
  return { student_code, first_name, gender, ...kept }
}
