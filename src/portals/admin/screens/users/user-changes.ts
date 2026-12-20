import type { GlobalUser } from '~/portals/admin/api/types'
import type { UpdateUserInput } from '~/portals/admin/api/users'
import type { UserFormValues } from './user-form-schema'

const sameSet = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && a.every((item) => b.includes(item))

/** Only what changed: `roles`, when present, replaces the whole set. Null when nothing did. */
export function diffUser(values: UserFormValues, user: GlobalUser, canAssignRoles: boolean): UpdateUserInput | null {
  const changes: UpdateUserInput = { id: user.id }
  if (values.name.trim() !== user.name) changes.name = values.name.trim()
  if (values.email !== user.email) changes.email = values.email
  if (values.password !== '') {
    changes.password = values.password
    changes.password_confirmation = values.password_confirmation
  }
  if (canAssignRoles && !sameSet(values.roles, user.roles)) changes.roles = values.roles

  return Object.keys(changes).length === 1 ? null : changes
}
