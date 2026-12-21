import { useDict } from '~/lib/i18n/use-dict'
import { SelectField } from '~/ui/select-field'
import { useStageOptions } from '~/portals/school/api/use-options'
import { GradeField, TermField } from '~/portals/school/components/term-grade-fields'
import { schoolText } from '~/portals/school/school.i18n'
import { resultsText } from './results.i18n'

type FilterKey = 'term' | 'stage' | 'grade'

interface ResultsFiltersProps {
  values: Record<FilterKey, string>
  onChange: (key: FilterKey, value: string) => void
  /** Changing the stage also clears the grade, so it is its own handler. */
  onStageChange: (stageId: string) => void
}

export function ResultsFilters({ values, onChange, onStageChange }: ResultsFiltersProps) {
  const text = useDict(resultsText)
  const shell = useDict(schoolText)
  const stages = useStageOptions()

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <TermField value={values.term} onChange={(value) => onChange('term', value)} required />
      <SelectField
        label={text.filters.stage}
        value={values.stage}
        onChange={(event) => onStageChange(event.target.value)}
        options={stages}
        placeholder={text.filters.anyStage}
      />
      <GradeField
        value={values.grade}
        onChange={(value) => onChange('grade', value)}
        stageId={values.stage || undefined}
        placeholder={shell.pickers.allGrades}
      />
    </div>
  )
}
