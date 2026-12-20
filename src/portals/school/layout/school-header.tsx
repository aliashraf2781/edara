import { useLocation, useNavigate } from 'react-router'
import { useDict } from '~/lib/i18n/use-dict'
import { Avatar } from '~/ui/avatar'
import { DropdownMenu } from '~/ui/dropdown-menu'
import { LocaleToggle, ThemeToggle } from '~/ui/preference-controls'
import { Stamp } from '~/ui/stamp'
import { Topbar } from '~/ui/topbar'
import type { SchoolRole } from '../api/roles'
import { useSchoolSession } from '../auth/session-context'
import { useSchoolLogout } from '../auth/use-school-session'
import { schoolText } from '../school.i18n'
import { buildSchoolBreadcrumbs } from './school-breadcrumbs'

interface SchoolHeaderProps {
  onMenuClick: () => void
  onOpenSearch: () => void
}

export function SchoolHeader({ onMenuClick, onOpenSearch }: SchoolHeaderProps) {
  const text = useDict(schoolText)
  const { user, school } = useSchoolSession()
  const logout = useSchoolLogout()
  const { pathname } = useLocation()
  const navigate = useNavigate()

  return (
    <Topbar
      onMenuClick={onMenuClick}
      menuLabel={text.header.menu}
      breadcrumbs={buildSchoolBreadcrumbs(pathname, school.name, text)}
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
                <Avatar name={user.name} size="sm" shape="circle" />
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
                      {text.roles[role as SchoolRole] ?? role}
                    </Stamp>
                  ))}
                </div>
              </div>
            }
            items={[
              { id: 'profile', label: text.nav.profile, icon: 'user', onSelect: () => navigate('/school/profile') },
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
