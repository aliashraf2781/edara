import { useState } from 'react'
import { useDebouncedValue } from '~/lib/hooks/use-debounced-value'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Dialog } from '~/ui/dialog'
import { SearchInput } from '~/ui/search-input'
import { Select } from '~/ui/select'
import { adminText } from '~/portals/admin/admin.i18n'
import { useAdminReference } from '~/portals/admin/api/insights'
import type { SchoolStudentRow } from '~/portals/admin/api/school-data-types'
import { useSchoolStudents } from '~/portals/admin/api/school-students'
import { documentsText } from '../documents/documents.i18n'
import { QueryPickList } from '../documents/query-pick-list'
import { STAGES } from '../documents/stages'
import { resultsText } from '../results/results.i18n'
import { gradesInStage, narrowToStage } from './student-stage-filter'

const PER_PAGE = 12
/** A stage spans several grades, so more rows are fetched to narrow from. */
const STAGE_PER_PAGE = 100

interface StudentSwitchDialogProps {
  schoolCode: string
  initialSearch: string
  onClose: () => void
  onPick: (student: SchoolStudentRow) => void
}

export function StudentSwitchDialog({ schoolCode, initialSearch, onClose, onPick }: StudentSwitchDialogProps) {
  const text = useDict(documentsText)
  const filterText = useDict(resultsText).filters
  const shell = useDict(adminText)
  const reference = useAdminReference(schoolCode)
  const [searchText, setSearchText] = useState(initialSearch)
  const [stage, setStage] = useState('')
  const [chosenGrade, setChosenGrade] = useState('')
  const search = useDebouncedValue(searchText)

  const grades = gradesInStage(reference.data, stage)
  // A grade left over from another stage would show nothing, so it is dropped.
  const gradeId = grades.some((grade) => String(grade.id) === chosenGrade) ? chosenGrade : ''
  const stageOnly = stage !== '' && gradeId === ''
  const students = useSchoolStudents(schoolCode, {
    page: 1,
    perPage: stageOnly ? STAGE_PER_PAGE : PER_PAGE,
    search,
    gradeId,
    classroomId: '',
  })
  const visible = stageOnly ? narrowToStage(students, new Set(grades.map((grade) => String(grade.id)))) : students

  return (
    <Dialog
      open
      wide
      onClose={onClose}
      title={text.changeStudent}
      footer={<Button onClick={onClose}>{shell.common.cancel}</Button>}
    >
      <div className="grid items-center gap-3 sm:grid-cols-[2fr_1fr_1fr]">
        <SearchInput label={text.studentSearch} value={searchText} onChange={(event) => setSearchText(event.target.value)} />
        <Select
          aria-label={text.stageFilter}
          placeholder={text.allStages}
          value={stage}
          onChange={(event) => setStage(event.target.value)}
          options={STAGES.map((row) => ({ value: row.id, label: text.stages[row.id].name }))}
        />
        <Select
          aria-label={filterText.grade}
          placeholder={filterText.allGrades}
          value={gradeId}
          onChange={(event) => setChosenGrade(event.target.value)}
          options={grades.map((grade) => ({ value: grade.id, label: grade.name }))}
        />
      </div>
      <QueryPickList
        query={visible}
        codeOf={(row) => row.student_code}
        onPick={onPick}
        emptyTitle={text.noStudentsTitle}
        emptyBody={text.noStudentsBody}
      />
    </Dialog>
  )
}
