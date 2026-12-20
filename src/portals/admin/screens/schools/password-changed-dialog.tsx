import { useCopyToClipboard } from '~/lib/hooks/use-copy-to-clipboard'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Dialog } from '~/ui/dialog'
import { Icon } from '~/ui/icon'
import { useToast } from '~/ui/toast'
import { schoolFormText } from './school-detail.i18n'
import type { PasswordChanged } from './use-change-password'

interface PasswordChangedDialogProps {
  open: boolean
  done: PasswordChanged
  onClose: () => void
}

/** The one place the new password is shown, so the admin can copy it. */
export function PasswordChangedDialog({ open, done, onClose }: PasswordChangedDialogProps) {
  const text = useDict(schoolFormText).password
  const { notify } = useToast()
  const { copied, copy } = useCopyToClipboard()

  const onCopy = async () => {
    const ok = await copy(`${done.loginEmail}\n${done.password}`)
    if (!ok) notify('danger', text.copyFailed)
  }

  return (
    <Dialog
      open={open}
      busy
      onClose={onClose}
      title={text.title}
      footer={
        <Button variant="primary" onClick={onClose}>
          {text.close}
        </Button>
      }
    >
      <p>{text.doneBody}</p>
      <dl className="flex flex-col gap-3 rounded-control border border-line bg-sunken p-4">
        <div className="flex flex-col gap-1">
          <dt className="label-micro">{text.loginEmail}</dt>
          <dd className="font-mono text-body break-all text-ink select-all" dir="ltr">
            {done.loginEmail}
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="label-micro">{text.label}</dt>
          <dd className="font-mono text-h2 break-all text-ink select-all" dir="ltr">
            {done.password}
          </dd>
        </div>
      </dl>
      <Button onClick={() => void onCopy()}>
        <Icon name={copied ? 'check' : 'copy'} />
        {copied ? text.copied : text.copy}
      </Button>
    </Dialog>
  )
}
