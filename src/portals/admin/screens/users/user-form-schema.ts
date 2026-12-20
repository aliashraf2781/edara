import { z } from 'zod'
import { STRONG_PASSWORD, type ValidationText } from '~/lib/forms/validation.i18n'

export const USER_FORM_FIELDS = ['name', 'email', 'password', 'password_confirmation', 'roles'] as const

export type UserFormMode = 'create' | 'edit'

/** Create needs a strong password; edit treats a blank one as "keep the current password". */
export const makeUserSchema = (v: ValidationText, mode: UserFormMode) =>
  z
    .object({
      name: z.string().trim().min(1, v.required),
      email: z.email(v.email),
      password:
        mode === 'create'
          ? z.string().regex(STRONG_PASSWORD, v.passwordStrength)
          : z.string().refine((value) => value === '' || STRONG_PASSWORD.test(value), v.passwordStrength),
      password_confirmation: mode === 'create' ? z.string().min(1, v.required) : z.string(),
      // Optional per the API; a user with no role simply can't do anything yet.
      roles: z.array(z.string()),
    })
    .refine((values) => values.password === values.password_confirmation, {
      path: ['password_confirmation'],
      message: v.passwordMismatch,
    })

export type UserFormValues = z.infer<ReturnType<typeof makeUserSchema>>
