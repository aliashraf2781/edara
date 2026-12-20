import { useState } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Icon } from '~/ui/icon'
import { NoAccess } from '~/ui/no-access'
import { PageHeader } from '~/ui/page-header'
import { adminText } from '~/portals/admin/admin.i18n'
import { PERMISSION } from '~/portals/admin/api/permissions'
import { useGlobalRoles } from '~/portals/admin/api/roles'
import type { Role } from '~/portals/admin/api/types'
import { useAdminSession } from '~/portals/admin/auth/session-context'
import { DeleteRoleDialog } from './delete-role-dialog'
import { RoleDrawer } from './role-drawer'
import { RolesList } from './roles-list'
import { rolesText } from './roles.i18n'

/**
 * Viewing needs `view-global-users`. Writing is role-gated (global-admin or
 * super-admin) and never offered on the built-in roles: the backend would let
 * it through, and one slip there can lock every operator out.
 */
export function RolesScreen() {
  const text = useDict(rolesText)
  const shell = useDict(adminText)
  const { can, isGlobalAdmin } = useAdminSession()
  const allowed = can(PERMISSION.viewGlobalUsers)
  const roles = useGlobalRoles(allowed)

  // `false` closed, `null` creating, a Role editing.
  const [editing, setEditing] = useState<Role | null | false>(false)
  const [removing, setRemoving] = useState<Role | null>(null)

  if (!allowed) return <NoAccess title={text.title} description={shell.guard.noAccess} />

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={text.title}
        description={isGlobalAdmin ? text.description : `${text.description} ${text.readOnlyNote}`}
        actions={
          isGlobalAdmin ? (
            <Button variant="primary" onClick={() => setEditing(null)} disabled={!roles.data}>
              <Icon name="plus" />
              {text.newRole}
            </Button>
          ) : null
        }
      />

      <RolesList roles={roles} canManage={isGlobalAdmin} onEdit={setEditing} onRemove={setRemoving} />

      {isGlobalAdmin && editing !== false && roles.data ? (
        <RoleDrawer
          key={editing?.id ?? 'new'}
          role={editing}
          existing={roles.data}
          onClose={() => setEditing(false)}
        />
      ) : null}

      <DeleteRoleDialog role={removing} onClose={() => setRemoving(null)} />
    </div>
  )
}
