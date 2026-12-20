import { useNavigate } from 'react-router'
import { useDict } from '~/lib/i18n/use-dict'
import { useTheme } from '~/lib/hooks/use-theme'
import { useLocale } from '~/lib/i18n/locale-context'
import { LOCALE_LABEL } from '~/lib/i18n/locales'
import type { CommandItem } from '~/ui/command-palette'
import { adminText } from '../admin.i18n'
import { PERMISSION } from '../api/permissions'
import { useAdminSession } from '../auth/session-context'
import { useAdminLogout } from '../auth/use-admin-session'

export function useAdminCommands(): readonly CommandItem[] {
  const text = useDict(adminText)
  const navigate = useNavigate()
  const { can } = useAdminSession()
  const logout = useAdminLogout()
  const { preference, setPreference } = useTheme()
  const { locale, setLocale } = useLocale()
  const nextLocale = locale === 'ar' ? 'en' : 'ar'

  const items: CommandItem[] = []
  if (can(PERMISSION.viewTenants)) {
    items.push(
      { id: 'schools', group: 'navigation', label: text.nav.schools, icon: 'school', onSelect: () => navigate('/admin/schools') },
      { id: 'insights', group: 'navigation', label: text.nav.insights, icon: 'chart', onSelect: () => navigate('/admin/insights') },
      { id: 'documents', group: 'navigation', label: text.nav.documents, icon: 'sheet', onSelect: () => navigate('/admin/documents') },
    )
  }
  if (can(PERMISSION.createTenant)) {
    items.push({ id: 'new-school', group: 'actions', label: text.header.newSchool, icon: 'plus', onSelect: () => navigate('/admin/schools/new') })
  }
  if (can(PERMISSION.viewGlobalUsers)) {
    items.push(
      { id: 'users', group: 'navigation', label: text.nav.users, icon: 'users', onSelect: () => navigate('/admin/users') },
      { id: 'roles', group: 'navigation', label: text.nav.roles, icon: 'shield', onSelect: () => navigate('/admin/roles') },
    )
  }
  items.push(
    { id: 'profile', group: 'navigation', label: text.nav.profile, icon: 'user', onSelect: () => navigate('/admin/profile') },
    { id: 'theme', group: 'actions', label: text.header.theme, icon: preference === 'dark' ? 'sun' : 'moon', onSelect: () => setPreference(preference === 'dark' ? 'light' : 'dark') },
    { id: 'locale', group: 'actions', label: `${text.header.language}: ${LOCALE_LABEL[nextLocale]}`, icon: 'globe', onSelect: () => setLocale(nextLocale) },
    { id: 'logout', group: 'actions', label: text.header.signOut, icon: 'logout', onSelect: () => logout.mutate() },
  )
  return items
}
