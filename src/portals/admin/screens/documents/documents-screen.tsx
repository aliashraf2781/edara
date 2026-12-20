import { useState } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { PageHeader } from '~/ui/page-header'
import type { SchoolStudentRow } from '~/portals/admin/api/school-data-types'
import type { TenantSummary } from '~/portals/admin/api/types'
import { ActionsStep } from './actions-step'
import { documentsText } from './documents.i18n'
import { SchoolStep } from './school-step'
import { StudentStep } from './student-step'

/** Pick a school, then one of its students, then the document to issue. */
export function DocumentsScreen() {
  const text = useDict(documentsText)
  const [school, setSchool] = useState<TenantSummary | null>(null)
  const [student, setStudent] = useState<SchoolStudentRow | null>(null)

  const pickSchool = (row: TenantSummary) => {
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
      <SchoolStep school={school} onPick={pickSchool} onChange={changeSchool} />
      {school ? (
        // Keyed by school: choosing another one starts the student search over.
        <StudentStep
          key={school.id}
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
