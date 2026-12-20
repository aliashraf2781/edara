import { useState } from 'react'
import { isValidationError } from '~/lib/api/error'
import { validationText } from '~/lib/forms/validation.i18n'
import { useDict } from '~/lib/i18n/use-dict'
import { useToast } from '~/ui/toast'
import { adminText } from '~/portals/admin/admin.i18n'
import { useChangeTenantPassword } from '~/portals/admin/api/tenant-actions'
import { schoolFormText } from './school-detail.i18n'

const MIN_LENGTH = 8

export type PasswordChanged = { loginEmail: string; password: string }

/**
 * The backend never returns the password, so the only copy is what the admin
 * typed. It lives in this state until the dialog closes and is never stored or cached.
 */
export function useChangePassword(code: string, onClose: () => void) {
  const text = useDict(schoolFormText).password
  const v = useDict(validationText)
  const shell = useDict(adminText)
  const { notify } = useToast()
  const change = useChangeTenantPassword(code)

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [isVisible, setIsVisible] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formMessage, setFormMessage] = useState<string | null>(null)
  const [done, setDone] = useState<PasswordChanged | null>(null)

  const close = () => {
    setPassword('')
    setConfirm('')
    setIsVisible(false)
    setError(null)
    setFormMessage(null)
    setDone(null)
    onClose()
  }

  const submit = async () => {
    setFormMessage(null)
    if (password.length < MIN_LENGTH) return setError(v.minLength(MIN_LENGTH))
    if (confirm !== '' && confirm !== password) return setError(text.emailMismatch)
    setError(null)
    try {
      const result = await change.mutateAsync(password)
      notify('success', text.changed)
      setDone({ loginEmail: result.loginEmail, password })
    } catch (failure) {
      if (isValidationError(failure)) setError(failure.fieldErrors.password?.[0] ?? null)
      else setFormMessage(failure instanceof Error ? failure.message : shell.error.title)
    }
  }

  return {
    password,
    setPassword,
    confirm,
    setConfirm,
    isVisible,
    setIsVisible,
    error,
    formMessage,
    done,
    isPending: change.isPending,
    minLength: MIN_LENGTH,
    submit,
    close,
  }
}
