import type { BreadcrumbItem } from '~/ui/breadcrumbs'
import type { adminText } from '../admin.i18n'

type AdminDict = (typeof adminText)['ar']

export function buildAdminBreadcrumbs(pathname: string, text: AdminDict): BreadcrumbItem[] {
  const root: BreadcrumbItem = { label: text.portal, to: '/admin/schools' }
  const segments = pathname.replace(/^\/admin\/?/, '').split('/').filter(Boolean)
  if (segments.length === 0) return [root]

  const [first, second, third] = segments
  if (first === 'schools') {
    const base = { label: text.nav.schools, to: '/admin/schools' }
    if (!second) return [root, { label: text.nav.schools }]
    if (second === 'new') return [root, base, { label: text.header.newSchool }]
    const school = { label: second, to: `/admin/schools/${second}` }
    if (third === 'results') return [root, base, school, { label: text.nav.insights }]
    if (third === 'students') return [root, base, school, { label: text.nav.documents }]
    return [root, base, { label: second }]
  }

  const map: Record<string, string> = {
    insights: text.nav.insights,
    documents: text.nav.documents,
    users: text.nav.users,
    roles: text.nav.roles,
    'audit-log': text.nav.audit,
    profile: text.nav.profile,
  }
  const label = map[first]
  return label ? [root, { label }] : [root]
}
