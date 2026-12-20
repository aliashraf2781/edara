import { useState } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { PageHeader } from '~/ui/page-header'
import type { SchoolStats, SchoolStudentRow } from '~/portals/admin/api/school-data-types'
import { ActionsStep } from './actions-step'
import { documentsText } from './documents.i18n'
import { SchoolStep } from './school-step'
import type { StageId } from './stages'
import { StageStep } from './stage-step'
import { StudentStep } from './student-step'

/** Pick a stage, a school that uploaded its results, one of its students, then the document to issue. */
export function DocumentsScreen() {
  const text = useDict(documentsText)
  const [stage, setStage] = useState<StageId | null>(null)
  const [school, setSchool] = useState<SchoolStats | null>(null)
  const [student, setStudent] = useState<SchoolStudentRow | null>(null)

  const pickStage = (next: StageId | null) => {
    setStage(next)
    setSchool(null)
    setStudent(null)
  }
  const pickSchool = (row: SchoolStats) => {
    setSchool(row)
    setStudent(null)
  }
  const changeSchool = () => {
    setSchool(null)
    setStudent(null)
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={text.title} description={text.description} />
      <StageStep stage={stage} onPick={pickStage} onChange={() => pickStage(null)} />
      {stage ? <SchoolStep stage={stage} school={school} onPick={pickSchool} onChange={changeSchool} /> : null}
      {school ? (
        // Keyed by school: choosing another one starts the student search over.
        <StudentStep
          key={school.code}
          schoolCode={school.code}
          student={student}
          onPick={setStudent}
          onChange={() => setStudent(null)}
        />
      ) : null}
      {school && student ? <ActionsStep schoolCode={school.code} student={student} /> : null}
    </div>
  )
}
