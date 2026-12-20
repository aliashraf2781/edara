import { useDict } from '~/lib/i18n/use-dict'
import type { IconName } from '~/ui/icon'
import { SidebarBrand, SidebarNavFooter, SidebarNavGroup, SidebarNavLink } from '~/ui/sidebar-nav'
import { adminText } from '../admin.i18n'
import { PERMISSION } from '../api/permissions'
import { useAdminSession } from '../auth/session-context'

interface NavItem {
  to: string
  label: string
  icon: IconName
  permission: string | null
  pending?: boolean
}

export function AdminSidebar({ onToggleCollapse }: { onToggleCollapse: () => void }) {
  const text = useDict(adminText)
  const { can } = useAdminSession()

  const overview: NavItem[] = [
    { to: '/admin/schools', label: text.nav.schools, icon: 'school', permission: PERMISSION.viewTenants },
  ]
  const results: NavItem[] = [
    { to: '/admin/insights', label: text.nav.insights, icon: 'chart', permission: PERMISSION.viewTenants },
    { to: '/admin/documents', label: text.nav.documents, icon: 'sheet', permission: PERMISSION.viewTenants },
  ]
  const access: NavItem[] = [
    { to: '/admin/users', label: text.nav.users, icon: 'users', permission: PERMISSION.viewGlobalUsers },
    { to: '/admin/roles', label: text.nav.roles, icon: 'shield', permission: PERMISSION.viewGlobalUsers },
    { to: '/admin/audit-log', label: text.nav.audit, icon: 'clock', permission: PERMISSION.viewAuditLog, pending: true },
  ]
  const account: NavItem[] = [{ to: '/admin/profile', label: text.nav.profile, icon: 'user', permission: null }]

  const visible = (items: NavItem[]) => items.filter((item) => item.permission === null || can(item.permission))

  return (
    <nav aria-label={text.portal} className="flex h-full flex-col gap-4 overflow-y-auto p-3">
      <SidebarBrand
        title={text.portal}
        icon="shield"
        collapseLabel={text.header.collapseSidebar}
        expandLabel={text.header.expandSidebar}
        onToggleCollapse={onToggleCollapse}
      />

      <SidebarNavGroup label={text.nav.groups.overview}>
        {visible(overview).map((item) => (
          <SidebarNavLink key={item.to} to={item.to} icon={item.icon} label={item.label} />
        ))}
      </SidebarNavGroup>

      <SidebarNavGroup label={text.nav.groups.results}>
        {visible(results).map((item) => (
          <SidebarNavLink key={item.to} to={item.to} icon={item.icon} label={item.label} />
        ))}
      </SidebarNavGroup>

      <SidebarNavGroup label={text.nav.groups.access}>
        {visible(access).map((item) => (
          <SidebarNavLink
            key={item.to}
            to={item.to}
            icon={item.icon}
            label={item.label}
            badge={
              item.pending ? (
                <span className="rounded-pill bg-sunken px-2 py-0.5 text-[11px] font-medium text-muted">
                  {text.nav.comingSoon}
                </span>
              ) : undefined
            }
          />
        ))}
      </SidebarNavGroup>

      <SidebarNavFooter>
        {visible(account).map((item) => (
          <SidebarNavLink key={item.to} to={item.to} icon={item.icon} label={item.label} />
        ))}
      </SidebarNavFooter>
    </nav>
  )
}
