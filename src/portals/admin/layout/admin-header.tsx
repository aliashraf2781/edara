import { useLocation, useNavigate } from 'react-router'
import { useDict } from '~/lib/i18n/use-dict'
import { Avatar } from '~/ui/avatar'
import { DropdownMenu } from '~/ui/dropdown-menu'
import { LocaleToggle, ThemeToggle } from '~/ui/preference-controls'
import { Stamp } from '~/ui/stamp'
import { Topbar } from '~/ui/topbar'
import { adminText } from '../admin.i18n'
import { useAdminSession } from '../auth/session-context'
import { useAdminLogout } from '../auth/use-admin-session'
import { buildAdminBreadcrumbs } from './admin-breadcrumbs'

interface AdminHeaderProps {
  onMenuClick: () => void
  onOpenSearch: () => void
}

export function AdminHeader({ onMenuClick, onOpenSearch }: AdminHeaderProps) {
  const text = useDict(adminText)
  const { user } = useAdminSession()
  const logout = useAdminLogout()
  const { pathname } = useLocation()
  const navigate = useNavigate()

  return (
    <Topbar
      onMenuClick={onMenuClick}
      menuLabel={text.header.menu}
      breadcrumbs={buildAdminBreadcrumbs(pathname, text)}
      breadcrumbLabel={text.header.breadcrumb}
      onOpenSearch={onOpenSearch}
      searchLabel={text.header.search}
      actions={
        <>
          <LocaleToggle label={text.header.language} />
          <ThemeToggle label={text.header.theme} />

          <DropdownMenu
            triggerLabel={text.header.accountMenu}
            trigger={
              <>
                <Avatar name={user.name} src={user.avatar} size="sm" shape="circle" />
                <span className="hidden max-w-36 truncate text-small font-medium text-ink lg:inline">
                  {user.name}
                </span>
              </>
            }
            header={
              <div className="flex flex-col gap-1.5">
                <p className="truncate text-small font-semibold text-ink">{user.name}</p>
                <div className="flex flex-wrap gap-1">
                  {user.roles.map((role) => (
                    <Stamp key={role} tone="neutral" dot={false}>
                      {role}
                    </Stamp>
                  ))}
                </div>
              </div>
            }
            items={[
              { id: 'profile', label: text.nav.profile, icon: 'user', onSelect: () => navigate('/admin/profile') },
              {
                id: 'logout',
                label: text.header.signOut,
                icon: 'logout',
                destructive: true,
                dividerBefore: true,
                disabled: logout.isPending,
                onSelect: () => logout.mutate(),
              },
            ]}
          />
        </>
      }
    />
  )
}
