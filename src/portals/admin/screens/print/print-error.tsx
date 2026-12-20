import { useDict } from '~/lib/i18n/use-dict'
import { ErrorState } from '~/ui/error-state'
import { adminText } from '~/portals/admin/admin.i18n'

interface PrintErrorProps {
  error: unknown
  onRetry: () => void
}

export function PrintError({ error, onRetry }: PrintErrorProps) {
  const shell = useDict(adminText)
  return (
    <div className="mx-auto max-w-2xl p-8">
      <ErrorState error={error} onRetry={onRetry} labels={shell.error} />
    </div>
  )
}
