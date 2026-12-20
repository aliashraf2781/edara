import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { Icon } from '~/ui/icon'
import { Stamp } from '~/ui/stamp'
import { isBuiltInRole } from '~/portals/admin/api/permissions'
import type { Role } from '~/portals/admin/api/types'
import { globalUsersText } from '../users/users.i18n'
import { rolesText } from './roles.i18n'

interface RoleCardProps {
  role: Role
  canManage: boolean
  onEdit: (role: Role) => void
  onRemove: (role: Role) => void
}

export function RoleCard({ role, canManage, onEdit, onRemove }: RoleCardProps) {
  const text = useDict(rolesText)
  const userText = useDict(globalUsersText)
  const isBuiltIn = isBuiltInRole(role.name)

  return (
    <Card>
      <CardHeader
        title={userText.roleNames[role.name] ?? role.name}
        action={
          <div className="flex items-center gap-1">
            {isBuiltIn ? <Stamp tone="neutral">{text.builtIn}</Stamp> : null}
            {canManage && !isBuiltIn ? (
              <>
                <Button variant="ghost" onClick={() => onEdit(role)}>
                  <Icon name="pencil" className="size-4" />
                  {text.edit}
                </Button>
                <Button
                  variant="ghost"
                  destructive
                  aria-label={`${text.delete}: ${role.name}`}
                  onClick={() => onRemove(role)}
                >
                  <Icon name="trash" className="size-4" />
                </Button>
              </>
            ) : null}
          </div>
        }
      />
      <CardBody className="flex flex-col gap-4">
        <p className="font-mono text-small text-muted" dir="ltr">
          {role.name}
        </p>
        {isBuiltIn && canManage ? <p className="text-small text-muted">{text.builtInNote}</p> : null}
        <div className="flex flex-wrap gap-2">
          {role.permissions.length === 0 ? (
            <p className="text-small text-muted">{text.noPermissions}</p>
          ) : (
            role.permissions.map((permission) => (
              <Stamp key={permission} tone="neutral">
                {permission}
              </Stamp>
            ))
          )}
        </div>
      </CardBody>
    </Card>
  )
}
