import { formatDate } from '~/lib/format'
import { useLocale } from '~/lib/i18n/locale-context'
import { useDict } from '~/lib/i18n/use-dict'
import type { StudentDetail } from '~/portals/admin/api/school-data-types'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { DefinitionList } from '~/ui/definition-list'
import { resultsText } from '../results.i18n'

export function StudentIdentityCard({ detail }: { detail: StudentDetail }) {
  const text = useDict(resultsText).student
  const { locale } = useLocale()
  const { student, grade_name, classroom_name, school } = detail

  return (
    <Card>
      <CardHeader title={text.identity} />
      <CardBody>
        <DefinitionList
          columns={3}
          items={[
            { term: text.code, value: student.student_code, mono: true },
            { term: text.seat, value: student.seat_no, mono: true },
            { term: text.nationalId, value: student.national_id, mono: true },
            { term: text.gender, value: text.genders[student.gender] },
            { term: text.birthDate, value: formatDate(student.birth_date, locale) },
            { term: text.grade, value: grade_name },
            { term: text.classroom, value: classroom_name },
            { term: text.school, value: school.name },
          ]}
        />
      </CardBody>
    </Card>
  )
}
