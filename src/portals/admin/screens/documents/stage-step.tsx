import { useDict } from '~/lib/i18n/use-dict'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { ActionTile } from './action-tile'
import { ChangeLink } from './change-link'
import { ChosenSummary } from './chosen-summary'
import { documentsText } from './documents.i18n'
import { STAGES, type StageId } from './stages'

interface StageStepProps {
  stage: StageId | null
  onPick: (stage: StageId) => void
  onChange: () => void
}

export function StageStep({ stage, onPick, onChange }: StageStepProps) {
  const text = useDict(documentsText)
  const picked = STAGES.find((row) => row.id === stage)

  return (
    <Card>
      <CardHeader
        title={text.stepStage}
        action={picked ? <ChangeLink onClick={onChange}>{text.changeStage}</ChangeLink> : undefined}
      />
      <CardBody>
        {picked ? (
          <ChosenSummary icon="school" name={text.stages[picked.id].name} code={`${picked.first}–${picked.last}`} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            {STAGES.map(({ id }) => (
              <ActionTile
                key={id}
                icon="school"
                title={text.stages[id].name}
                hint={text.stages[id].hint}
                onClick={() => onPick(id)}
              />
            ))}
          </div>
        )}
      </CardBody>
    </Card>
  )
}
