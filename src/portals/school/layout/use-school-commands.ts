import { useNavigate } from 'react-router'
import { useTheme } from '~/lib/hooks/use-theme'
import { useLocale } from '~/lib/i18n/locale-context'
import { LOCALE_LABEL } from '~/lib/i18n/locales'
import { useDict } from '~/lib/i18n/use-dict'
import type { CommandItem } from '~/ui/command-palette'
import { useSchoolSession } from '../auth/session-context'
import { useSchoolLogout } from '../auth/use-school-session'
import { schoolText } from '../school.i18n'

export function useSchoolCommands(): readonly CommandItem[] {
  const text = useDict(schoolText)
  const navigate = useNavigate()
  const { can } = useSchoolSession()
  const logout = useSchoolLogout()
  const { preference, setPreference } = useTheme()
  const { locale, setLocale } = useLocale()
  const nextLocale = locale === 'ar' ? 'en' : 'ar'

  const items: CommandItem[] = [
    { id: 'dashboard', group: 'navigation', label: text.nav.dashboard, icon: 'chart', onSelect: () => navigate('/school/dashboard') },
    { id: 'academics', group: 'navigation', label: text.nav.academics, icon: 'ledger', onSelect: () => navigate('/school/academics') },
    { id: 'students', group: 'navigation', label: text.nav.students, icon: 'users', onSelect: () => navigate('/school/students') },
    { id: 'results', group: 'navigation', label: text.nav.results, icon: 'sheet', onSelect: () => navigate('/school/results') },
  ]
  if (can.isAdmin) {
    items.push({ id: 'archive', group: 'navigation', label: text.nav.archive, icon: 'ledger', onSelect: () => navigate('/school/archive') })
  }
  items.push(
    { id: 'imports', group: 'navigation', label: text.nav.imports, icon: 'upload', onSelect: () => navigate('/school/imports') },
    { id: 'reports', group: 'navigation', label: text.nav.reports, icon: 'chart', onSelect: () => navigate('/school/reports') },
  )
  if (can.canManageStaff) {
    items.push({ id: 'staff', group: 'navigation', label: text.nav.staff, icon: 'shield', onSelect: () => navigate('/school/staff') })
  }
  items.push(
    { id: 'profile', group: 'navigation', label: text.nav.profile, icon: 'user', onSelect: () => navigate('/school/profile') },
    { id: 'theme', group: 'actions', label: text.header.theme, icon: preference === 'dark' ? 'sun' : 'moon', onSelect: () => setPreference(preference === 'dark' ? 'light' : 'dark') },
    { id: 'locale', group: 'actions', label: `${text.header.language}: ${LOCALE_LABEL[nextLocale]}`, icon: 'globe', onSelect: () => setLocale(nextLocale) },
    { id: 'logout', group: 'actions', label: text.header.signOut, icon: 'logout', onSelect: () => logout.mutate() },
  )
  return items
}
