import { useDict } from '~/lib/i18n/use-dict'
import { SelectField } from '~/ui/select-field'
import { useClassroomOptions } from '~/portals/school/api/use-options'
import { GradeField, TermField } from '~/portals/school/components/term-grade-fields'
import { schoolText } from '~/portals/school/school.i18n'
import { resultsText } from './results.i18n'

type FilterKey = 'term' | 'grade' | 'classroom'

interface ResultsFiltersProps {
  values: Record<FilterKey, string>
  onChange: (key: FilterKey, value: string) => void
  /** Changing the grade also clears the classroom, so it is its own handler. */
  onGradeChange: (gradeId: string) => void
}

export function ResultsFilters({ values, onChange, onGradeChange }: ResultsFiltersProps) {
  const text = useDict(resultsText)
  const shell = useDict(schoolText)
  const classrooms = useClassroomOptions({ gradeId: values.grade || undefined })

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <TermField value={values.term} onChange={(value) => onChange('term', value)} required />
      <GradeField value={values.grade} onChange={onGradeChange} placeholder={shell.pickers.allGrades} />
      <SelectField
        label={text.filters.classroom}
        value={values.classroom}
        onChange={(event) => onChange('classroom', event.target.value)}
        options={classrooms}
        placeholder={text.filters.anyClassroom}
      />
    </div>
  )
}
