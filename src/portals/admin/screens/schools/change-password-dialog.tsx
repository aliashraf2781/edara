import { validationText } from '~/lib/forms/validation.i18n'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Checkbox } from '~/ui/checkbox'
import { Dialog } from '~/ui/dialog'
import { FormAlert } from '~/ui/form-alert'
import { Icon } from '~/ui/icon'
import { TextField } from '~/ui/text-field'
import { PasswordChangedDialog } from './password-changed-dialog'
import { schoolFormText } from './school-detail.i18n'
import { useChangePassword } from './use-change-password'

interface ChangePasswordDialogProps {
  code: string
  open: boolean
  onClose: () => void
}

export function ChangePasswordDialog({ code, open, onClose }: ChangePasswordDialogProps) {
  const text = useDict(schoolFormText).password
  const v = useDict(validationText)
  const form = useChangePassword(code, onClose)
  const fieldType = form.isVisible ? 'text' : 'password'

  if (form.done) return <PasswordChangedDialog open={open} done={form.done} onClose={form.close} />

  return (
    <Dialog
      open={open}
      busy={form.isPending}
      onClose={form.close}
      title={text.title}
      footer={
        <>
          <Button onClick={form.close} disabled={form.isPending}>
            {text.cancel}
          </Button>
          <Button variant="primary" onClick={() => void form.submit()} loading={form.isPending}>
            {text.save}
          </Button>
        </>
      }
    >
      <p className="flex items-start gap-2 rounded-control border border-attention border-s-2 bg-attention/12 px-3 py-2 text-small text-attention">
        <Icon name="alert" className="size-4" />
        <span>{text.warning}</span>
      </p>
      <FormAlert message={form.formMessage} />

      <TextField
        label={text.label}
        error={form.error ?? undefined}
        hint={v.minLength(form.minLength)}
        required
        value={form.password}
        onChange={(event) => form.setPassword(event.target.value)}
        type={fieldType}
        revealable={false}
        dir="ltr"
        autoComplete="new-password"
      />
      <TextField
        label={text.confirm}
        value={form.confirm}
        onChange={(event) => form.setConfirm(event.target.value)}
        type={fieldType}
        revealable={false}
        dir="ltr"
        autoComplete="new-password"
      />

      <Checkbox
        label={form.isVisible ? text.hide : text.show}
        checked={form.isVisible}
        onChange={(event) => form.setIsVisible(event.target.checked)}
      />
    </Dialog>
  )
}
