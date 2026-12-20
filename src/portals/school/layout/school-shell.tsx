import { Outlet } from 'react-router'
import { useDict } from '~/lib/i18n/use-dict'
import { AppShell } from '~/ui/app-shell'
import { CommandPalette } from '~/ui/command-palette'
import { useCommandPalette } from '~/ui/use-command-palette'
import { useSidebarCollapsed } from '~/ui/use-sidebar-collapsed'
import { schoolText } from '../school.i18n'
import { RequireSchool } from './require-school'
import { SchoolHeader } from './school-header'
import { SchoolSidebar } from './school-sidebar'
import { useSchoolCommands } from './use-school-commands'

function SchoolLayoutInner() {
  const text = useDict(schoolText)
  const { collapsed, toggle } = useSidebarCollapsed()
  const { open, openPalette, closePalette } = useCommandPalette()
  const commands = useSchoolCommands()

  return (
    <>
      <AppShell
        navLabel={text.portal}
        closeLabel={text.common.close}
        collapsed={collapsed}
        onToggleCollapse={toggle}
        sidebar={({ onToggleCollapse }) => <SchoolSidebar onToggleCollapse={onToggleCollapse} />}
        header={(onMenuClick) => (
          <SchoolHeader onMenuClick={onMenuClick} onOpenSearch={openPalette} />
        )}
      >
        <Outlet />
      </AppShell>

      <CommandPalette open={open} onClose={closePalette} items={commands} />
    </>
  )
}

export function SchoolShell() {
  return (
    <RequireSchool>
      <SchoolLayoutInner />
    </RequireSchool>
  )
}
