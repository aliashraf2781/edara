import { formatDate } from '~/lib/format'
import { useLocale } from '~/lib/i18n/locale-context'
import { useDict } from '~/lib/i18n/use-dict'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { DefinitionList } from '~/ui/definition-list'
import type { Student } from '~/portals/school/api/types'
import { schoolText } from '~/portals/school/school.i18n'
import { studentsText } from './students.i18n'

export function StudentProfileCard({ student }: { student: Student }) {
  const text = useDict(studentsText)
  const shell = useDict(schoolText)
  const { locale } = useLocale()

  return (
    <Card>
      <CardHeader title={text.detail} />
      <CardBody>
        {/* No grade or classroom field here: that is enrollment history. */}
        <DefinitionList
          columns={3}
          items={[
            { term: text.fields.nationalId, value: student.national_id ?? shell.common.none, mono: true },
            { term: text.fields.gender, value: text.genders[student.gender] },
            {
              term: text.fields.birthDate,
              value: student.birth_date ? formatDate(student.birth_date, locale) : shell.common.none,
            },
            { term: text.fields.guardianName, value: student.guardian_name ?? shell.common.none },
            { term: text.fields.guardianPhone, value: student.guardian_phone ?? shell.common.none, mono: true },
          ]}
        />
      </CardBody>
    </Card>
  )
}
