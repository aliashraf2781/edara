import { useDict } from '~/lib/i18n/use-dict'
import type { IconName } from '~/ui/icon'
import { SidebarBrand, SidebarNavFooter, SidebarNavGroup, SidebarNavLink } from '~/ui/sidebar-nav'
import { useSchoolSession } from '../auth/session-context'
import { schoolText } from '../school.i18n'

interface NavItem {
  to: string
  label: string
  icon: IconName
}

export function SchoolSidebar({ onToggleCollapse }: { onToggleCollapse: () => void }) {
  const text = useDict(schoolText)
  const { can, school } = useSchoolSession()

  const overview: NavItem[] = [{ to: '/school/dashboard', label: text.nav.dashboard, icon: 'chart' }]
  const academic: NavItem[] = [
    { to: '/school/academics', label: text.nav.academics, icon: 'ledger' },
    { to: '/school/students', label: text.nav.students, icon: 'users' },
    { to: '/school/results', label: text.nav.results, icon: 'sheet' },
    ...(can.isAdmin ? [{ to: '/school/archive', label: text.nav.archive, icon: 'ledger' as const }] : []),
  ]
  const data: NavItem[] = [
    { to: '/school/imports', label: text.nav.imports, icon: 'upload' },
    { to: '/school/reports', label: text.nav.reports, icon: 'chart' },
  ]
  const team: NavItem[] = can.canManageStaff
    ? [{ to: '/school/staff', label: text.nav.staff, icon: 'shield' }]
    : []
  const account: NavItem[] = [{ to: '/school/profile', label: text.nav.profile, icon: 'user' }]

  return (
    <nav aria-label={text.portal} className="flex h-full flex-col gap-4 overflow-y-auto p-3">
      <SidebarBrand
        title={school.name}
        subtitle={school.code}
        icon="school"
        collapseLabel={text.header.collapseSidebar}
        expandLabel={text.header.expandSidebar}
        onToggleCollapse={onToggleCollapse}
      />

      <SidebarNavGroup label={text.nav.groups.overview}>
        {overview.map((item) => (
          <SidebarNavLink key={item.to} to={item.to} icon={item.icon} label={item.label} />
        ))}
      </SidebarNavGroup>

      <SidebarNavGroup label={text.nav.groups.academic}>
        {academic.map((item) => (
          <SidebarNavLink key={item.to} to={item.to} icon={item.icon} label={item.label} />
        ))}
      </SidebarNavGroup>

      <SidebarNavGroup label={text.nav.groups.data}>
        {data.map((item) => (
          <SidebarNavLink key={item.to} to={item.to} icon={item.icon} label={item.label} />
        ))}
      </SidebarNavGroup>

      {team.length > 0 ? (
        <SidebarNavGroup label={text.nav.groups.team}>
          {team.map((item) => (
            <SidebarNavLink key={item.to} to={item.to} icon={item.icon} label={item.label} />
          ))}
        </SidebarNavGroup>
      ) : null}

      <SidebarNavFooter>
        {account.map((item) => (
          <SidebarNavLink key={item.to} to={item.to} icon={item.icon} label={item.label} />
        ))}
      </SidebarNavFooter>
    </nav>
  )
}
