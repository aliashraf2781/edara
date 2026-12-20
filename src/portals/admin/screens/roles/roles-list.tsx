import type { UseQueryResult } from '@tanstack/react-query'
import { useDict } from '~/lib/i18n/use-dict'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { LoadingBlock } from '~/ui/loading-block'
import { adminText } from '~/portals/admin/admin.i18n'
import type { Role } from '~/portals/admin/api/types'
import { RoleCard } from './role-card'
import { rolesText } from './roles.i18n'

interface RolesListProps {
  roles: UseQueryResult<Role[]>
  canManage: boolean
  onEdit: (role: Role) => void
  onRemove: (role: Role) => void
}

export function RolesList({ roles, canManage, onEdit, onRemove }: RolesListProps) {
  const text = useDict(rolesText)
  const shell = useDict(adminText)

  if (roles.isPending) {
    return (
      <LoadingBlock label={shell.guard.loading} />
    )
  }
  if (roles.isError) {
    return <ErrorState error={roles.error} onRetry={() => void roles.refetch()} labels={shell.error} />
  }
  if (roles.data.length === 0) return <EmptyState title={text.emptyTitle} description={text.emptyBody} />

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {roles.data.map((role) => (
        <RoleCard key={role.id} role={role} canManage={canManage} onEdit={onEdit} onRemove={onRemove} />
      ))}
    </div>
  )
}
