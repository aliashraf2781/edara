import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { applyFieldErrors } from '~/lib/forms/apply-field-errors'
import { validationText } from '~/lib/forms/validation.i18n'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { Checkbox } from '~/ui/checkbox'
import { FormAlert } from '~/ui/form-alert'
import { SelectField } from '~/ui/select-field'
import { TextField } from '~/ui/text-field'
import { useToast } from '~/ui/toast'
import { adminText } from '~/portals/admin/admin.i18n'
import { PERMISSION } from '~/portals/admin/api/permissions'
import { useAttachTenantAdmin } from '~/portals/admin/api/tenant-admins'
import type { AdminRelationship, Tenant } from '~/portals/admin/api/types'
import { useGlobalUserList } from '~/portals/admin/api/users'
import { useAdminSession } from '~/portals/admin/auth/session-context'
import { schoolFormText } from './school-detail.i18n'

const RELATIONSHIPS: readonly AdminRelationship[] = ['owner', 'officer', 'reviewer']
const FIELDS = ['user_id', 'relationship', 'is_primary'] as const
const CANDIDATES_PER_PAGE = 100

const makeSchema = (required: string, invalidId: string) =>
  z.object({
    // The API wants the integer id of an existing user.
    user_id: z.string().trim().min(1, required).regex(/^\d+$/, invalidId),
    relationship: z.enum(RELATIONSHIPS),
    is_primary: z.boolean(),
  })

type OfficerForm = z.infer<ReturnType<typeof makeSchema>>

export function AddOfficerCard({ tenant }: { tenant: Tenant }) {
  const text = useDict(schoolFormText).officers
  const shell = useDict(adminText)
  const v = useDict(validationText)
  const { can } = useAdminSession()
  const { notify } = useToast()
  const attach = useAttachTenantAdmin(tenant.code)
  const [formMessage, setFormMessage] = useState<string | null>(null)

  // A picker needs the user list; without that permission fall back to a raw id.
  const canPick = can(PERMISSION.viewGlobalUsers)
  const candidates = useGlobalUserList(
    { page: 1, perPage: CANDIDATES_PER_PAGE, search: '', status: 'active', role: '', email: '', sort: 'name' },
    canPick,
  )
  const attached = new Set(tenant.admins.map((admin) => admin.id))
  const userOptions = (candidates.data?.data ?? [])
    .filter((user) => !attached.has(user.id))
    .map((user) => ({ value: user.id, label: `${user.name} — ${user.email}` }))

  const form = useForm<OfficerForm>({
    resolver: zodResolver(makeSchema(v.required, text.invalidUserId)),
    defaultValues: { user_id: '', relationship: 'officer', is_primary: false },
  })
  const { errors } = form.formState

  const onSubmit = form.handleSubmit(async (values) => {
    setFormMessage(null)
    try {
      await attach.mutateAsync(values)
      notify('success', text.added)
      form.reset()
    } catch (error) {
      setFormMessage(applyFieldErrors(error, form.setError, FIELDS, shell.error.title).formMessage)
    }
  })

  return (
    <Card>
      <CardHeader title={text.add} />
      <CardBody>
        <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
          <FormAlert message={formMessage} />
          <p className="text-small text-muted">{text.description}</p>

          <div className="grid gap-4 md:grid-cols-2">
            {canPick && !candidates.isError ? (
              <SelectField
                label={text.userId}
                error={errors.user_id?.message}
                required
                placeholder={candidates.isPending ? shell.guard.loading : text.pickUser}
                options={userOptions}
                {...form.register('user_id')}
              />
            ) : (
              <TextField
                numeral
                label={text.userId}
                error={errors.user_id?.message}
                required
                inputMode="numeric"
                {...form.register('user_id')}
              />
            )}
            <SelectField
              label={text.relationship}
              error={errors.relationship?.message}
              required
              options={RELATIONSHIPS.map((value) => ({ value, label: text.roles[value] }))}
              {...form.register('relationship')}
            />
          </div>

          <Checkbox label={text.isPrimary} {...form.register('is_primary')} />

          <div className="flex justify-end">
            <Button type="submit" variant="primary" loading={form.formState.isSubmitting}>
              {text.add}
            </Button>
          </div>
        </form>
      </CardBody>
    </Card>
  )
}
