import { useState } from 'react'
import { useDebouncedValue } from '~/lib/hooks/use-debounced-value'
import { useDict } from '~/lib/i18n/use-dict'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { SearchInput } from '~/ui/search-input'
import { useTenantList } from '~/portals/admin/api/tenants'
import type { TenantSummary } from '~/portals/admin/api/types'
import { ChangeLink } from './change-link'
import { ChosenSummary } from './chosen-summary'
import { documentsText } from './documents.i18n'
import { QueryPickList } from './query-pick-list'

const PER_PAGE = 8

interface SchoolStepProps {
  school: TenantSummary | null
  onPick: (school: TenantSummary) => void
  onChange: () => void
}

export function SchoolStep({ school, onPick, onChange }: SchoolStepProps) {
  const text = useDict(documentsText)
  const [search, setSearch] = useState('')
  const query = useDebouncedValue(search)
  const schools = useTenantList(
    { page: 1, perPage: PER_PAGE, search: query, status: '', provisioningStatus: '' },
    school === null,
  )

  return (
    <Card>
      <CardHeader
        title={text.stepSchool}
        action={school ? <ChangeLink onClick={onChange}>{text.changeSchool}</ChangeLink> : undefined}
      />
      <CardBody className="flex flex-col gap-4">
        {school ? (
          <ChosenSummary icon="school" name={school.name} code={school.code} />
        ) : (
          <>
            <SearchInput label={text.schoolSearch} value={search} onChange={(event) => setSearch(event.target.value)} />
            <QueryPickList
              query={schools}
              codeOf={(row) => row.code}
              onPick={onPick}
              emptyTitle={text.noSchoolsTitle}
              emptyBody={text.noSchoolsBody}
            />
          </>
        )}
      </CardBody>
    </Card>
  )
}
