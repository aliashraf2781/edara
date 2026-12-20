import { useDict } from '~/lib/i18n/use-dict'
import { Stamp } from '~/ui/stamp'
import { usePlatformYears } from '~/portals/admin/api/academic-year'
import { PERMISSION } from '~/portals/admin/api/permissions'
import { useAdminSession } from '~/portals/admin/auth/session-context'
import { AddYearForm } from './add-year-form'
import { currentYearText } from './current-year.i18n'

/** Every academic year the platform knows, and (for global admins) a way to add one. */
export function PlatformYears() {
  const text = useDict(currentYearText)
  const { can, isGlobalAdmin } = useAdminSession()
  const platformYears = usePlatformYears(can(PERMISSION.viewTenants))

  return (
    <div className="flex flex-col gap-3 border-t border-line pt-4">
      <h3 className="text-body font-semibold text-ink">{text.yearsTitle}</h3>
      <p className="max-w-prose text-small text-muted">{text.yearsHint}</p>

      {platformYears.data ? (
        <ul className="flex flex-wrap gap-2">
          {platformYears.data.years.map((year) => (
            <li key={year.code}>
              <Stamp tone={year.isCurrent ? 'success' : 'neutral'}>
                {`‎${year.code}‎ · ${text.yearSchools(year.schools, platformYears.data.schools)}`}
              </Stamp>
            </li>
          ))}
        </ul>
      ) : null}

      {isGlobalAdmin ? <AddYearForm /> : null}
    </div>
  )
}
