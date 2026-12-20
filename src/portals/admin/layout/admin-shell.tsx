import { Outlet } from 'react-router'
import { useDict } from '~/lib/i18n/use-dict'
import { AppShell } from '~/ui/app-shell'
import { CommandPalette } from '~/ui/command-palette'
import { useCommandPalette } from '~/ui/use-command-palette'
import { useSidebarCollapsed } from '~/ui/use-sidebar-collapsed'
import { adminText } from '../admin.i18n'
import { AdminHeader } from './admin-header'
import { AdminSidebar } from './admin-sidebar'
import { RequireAdmin } from './require-admin'
import { useAdminCommands } from './use-admin-commands'

function AdminLayoutInner() {
  const text = useDict(adminText)
  const { collapsed, toggle } = useSidebarCollapsed()
  const { open, openPalette, closePalette } = useCommandPalette()
  const commands = useAdminCommands()

  return (
    <>
      <AppShell
        navLabel={text.portal}
        closeLabel={text.common.close}
        collapsed={collapsed}
        onToggleCollapse={toggle}
        sidebar={({ onToggleCollapse }) => <AdminSidebar onToggleCollapse={onToggleCollapse} />}
        header={(onMenuClick) => (
          <AdminHeader onMenuClick={onMenuClick} onOpenSearch={openPalette} />
        )}
      >
        <Outlet />
      </AppShell>

      <CommandPalette open={open} onClose={closePalette} items={commands} />
    </>
  )
}

export function AdminShell() {
  return (
    <RequireAdmin>
      <AdminLayoutInner />
    </RequireAdmin>
  )
}
