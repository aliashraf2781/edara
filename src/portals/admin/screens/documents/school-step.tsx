import { useDict } from '~/lib/i18n/use-dict'
import { Card, CardBody, CardHeader } from '~/ui/card'
import type { SchoolStats } from '~/portals/admin/api/school-data-types'
import { ChangeLink } from './change-link'
import { ChosenSummary } from './chosen-summary'
import { documentsText } from './documents.i18n'
import { SchoolPicker } from './school-picker'
import type { StageId } from './stages'

interface SchoolStepProps {
  stage: StageId
  school: SchoolStats | null
  onPick: (school: SchoolStats) => void
  onChange: () => void
}

/** Only schools that already uploaded marks for the stage are listed. */
export function SchoolStep({ stage, school, onPick, onChange }: SchoolStepProps) {
  const text = useDict(documentsText)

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
          <SchoolPicker stage={stage} onPick={onPick} />
        )}
      </CardBody>
    </Card>
  )
}
