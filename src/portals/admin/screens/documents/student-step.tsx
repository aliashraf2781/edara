import { useState } from 'react'
import { useDebouncedValue } from '~/lib/hooks/use-debounced-value'
import { useDict } from '~/lib/i18n/use-dict'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { SearchInput } from '~/ui/search-input'
import { useSchoolStudents } from '~/portals/admin/api/school-students'
import type { SchoolStudentRow } from '~/portals/admin/api/school-data-types'
import { ChangeLink } from './change-link'
import { ChosenSummary } from './chosen-summary'
import { documentsText } from './documents.i18n'
import { QueryPickList } from './query-pick-list'

const PER_PAGE = 8

interface StudentStepProps {
  schoolCode: string
  student: SchoolStudentRow | null
  onPick: (student: SchoolStudentRow) => void
  onChange: () => void
}

export function StudentStep({ schoolCode, student, onPick, onChange }: StudentStepProps) {
  const text = useDict(documentsText)
  const [search, setSearch] = useState('')
  const query = useDebouncedValue(search)
  const students = useSchoolStudents(
    schoolCode,
    { page: 1, perPage: PER_PAGE, search: query, gradeId: '', classroomId: '' },
    student === null,
  )

  return (
    <Card>
      <CardHeader
        title={text.stepStudent}
        action={student ? <ChangeLink onClick={onChange}>{text.changeStudent}</ChangeLink> : undefined}
      />
      <CardBody className="flex flex-col gap-4">
        {student ? (
          <ChosenSummary icon="user" name={student.name} code={student.student_code} />
        ) : (
          <>
            <SearchInput label={text.studentSearch} value={search} onChange={(event) => setSearch(event.target.value)} />
            <QueryPickList
              query={students}
              codeOf={(row) => row.student_code}
              onPick={onPick}
              emptyTitle={text.noStudentsTitle}
              emptyBody={text.noStudentsBody}
            />
          </>
        )}
      </CardBody>
    </Card>
  )
}
