import type { BreadcrumbItem } from '~/ui/breadcrumbs'
import type { schoolText } from '../school.i18n'

type SchoolDict = (typeof schoolText)['ar']

export function buildSchoolBreadcrumbs(
  pathname: string,
  schoolName: string,
  text: SchoolDict,
): BreadcrumbItem[] {
  const root: BreadcrumbItem = { label: schoolName, to: '/school/dashboard' }
  const segments = pathname.replace(/^\/school\/?/, '').split('/').filter(Boolean)
  if (segments.length === 0) return [root]

  const [first, second] = segments
  const labels: Record<string, string> = {
    dashboard: text.nav.dashboard,
    academics: text.nav.academics,
    archive: text.nav.archive,
    students: text.nav.students,
    results: text.nav.results,
    imports: text.nav.imports,
    reports: text.nav.reports,
    staff: text.nav.staff,
    profile: text.nav.profile,
  }
  const label = labels[first]
  if (!label) return [root]
  if (!second) return [root, { label }]
  return [root, { label, to: `/school/${first}` }, { label: `#${second}` }]
}
