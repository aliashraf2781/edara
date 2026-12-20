import { useNavigate } from 'react-router'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { PageHeader } from '~/ui/page-header'
import { resultsText } from '../results.i18n'
import { SchoolNav } from '../school-nav'

interface SchoolPageHeaderProps {
  code: string
  /** Absent until the school's figures load; the code stands in. */
  name: string | undefined
  description: string
}

export function SchoolPageHeader({ code, name, description }: SchoolPageHeaderProps) {
  const text = useDict(resultsText).school
  const navigate = useNavigate()
  const title = name ?? code

  return (
    <>
      <PageHeader
        title={title}
        description={description}
        meta={
          <span className="font-mono text-small text-muted" dir="ltr">
            {code}
          </span>
        }
        actions={<Button onClick={() => navigate(`/admin/schools/${code}`)}>{text.backToSchool}</Button>}
      />
      <SchoolNav code={code} label={title} />
    </>
  )
}
