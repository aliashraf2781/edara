import type { ReactNode } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Drawer } from '~/ui/drawer'
import { FormAlert } from '~/ui/form-alert'
import { schoolText } from '~/portals/school/school.i18n'

const FORM_ID = 'academic-resource-form'

interface ResourceDrawerProps {
  /** Null closes the drawer; `id: null` inside means creating. */
  editing: { id: string | null } | null
  title: string
  formMessage: string | null
  isSubmitting: boolean
  onClose: () => void
  onSubmit: () => void
  children: ReactNode
}

export function ResourceDrawer({
  editing,
  title,
  formMessage,
  isSubmitting,
  onClose,
  onSubmit,
  children,
}: ResourceDrawerProps) {
  const shell = useDict(schoolText)
  const verb = editing?.id === null ? shell.common.create : shell.common.edit

  return (
    <Drawer
      open={editing !== null}
      onClose={onClose}
      title={`${verb} — ${title}`}
      closeLabel={shell.common.close}
      footer={
        <>
          <Button onClick={onClose}>{shell.common.cancel}</Button>
          <Button type="submit" form={FORM_ID} variant="primary" loading={isSubmitting}>
            {shell.common.save}
          </Button>
        </>
      }
    >
      <form id={FORM_ID} noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
        <FormAlert message={formMessage} />
        {children}
      </form>
    </Drawer>
  )
}
