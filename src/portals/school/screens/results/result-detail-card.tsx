import { useDict } from '~/lib/i18n/use-dict'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { DefinitionList } from '~/ui/definition-list'
import type { Result } from '~/portals/school/api/types'
import { useCurriculumNames } from '~/portals/school/api/use-term-options'
import { schoolText } from '~/portals/school/school.i18n'
import { markLabel } from './mark'
import { resultsText } from './results.i18n'

export function ResultDetailCard({ record }: { record: Result }) {
  const text = useDict(resultsText)
  const shell = useDict(schoolText)
  const { termName, gradeName } = useCurriculumNames()

  return (
    <Card>
      <CardHeader title={text.detailTitle} />
      <CardBody>
        <DefinitionList
          columns={3}
          items={[
            {
              term: text.columns.mark,
              value: markLabel(record, { absent: text.absent, none: shell.common.none }),
              // Only a numeric mark is a numeral — expectation phrases and absent labels must stay RTL.
              mono: record.grading_type === 'numeric' && !record.is_absent,
            },
            { term: text.gradingTypeLabel, value: text.gradingTypes[record.grading_type] },
            { term: shell.pickers.term, value: termName(record.term_id) },
            { term: shell.pickers.grade, value: gradeName(record.grade_id) },
            { term: text.columns.code, value: record.student_code, mono: true },
            ...(record.reason ? [{ term: text.reason, value: record.reason }] : []),
          ]}
        />
      </CardBody>
    </Card>
  )
}
