import { validationText } from '~/lib/forms/validation.i18n'
import { useDict } from '~/lib/i18n/use-dict'
import type { Subject } from '~/portals/school/api/types'
import { academicsText } from './academics.i18n'
import { ResourcePanel } from './resource-panel'
import { SubjectFields } from './subject-fields'
import {
  makeSubjectSchema,
  SUBJECT_DEFAULTS,
  SUBJECT_FORM_FIELDS,
  subjectToForm,
  toSubjectPayload,
  type SubjectFormValues,
} from './subject-form'

export function SubjectsPanel({ editable }: { editable: boolean }) {
  const text = useDict(academicsText)
  const v = useDict(validationText)

  return (
    <ResourcePanel<Subject, SubjectFormValues>
      resource="subjects"
      title={text.tabs.subjects}
      editable={editable}
      empty={text.empty.subjects}
      schema={makeSubjectSchema(v)}
      fields={SUBJECT_FORM_FIELDS}
      defaults={SUBJECT_DEFAULTS}
      rowKey={(row) => row.grade_subject_id}
      rowLabel={(row) => row.name}
      toForm={subjectToForm}
      toPayload={toSubjectPayload}
      columns={[
        { key: 'code', header: text.fields.code, cell: (row) => <span className="font-mono">{row.code}</span> },
        { key: 'name', header: text.fields.name, cell: (row) => row.name },
        { key: 'gradingType', header: text.fields.gradingType, cell: (row) => text.gradingTypes[row.grading_type] },
        { key: 'max', header: text.fields.maxScore, numeric: true, cell: (row) => row.max_score ?? '—' },
        { key: 'pass', header: text.fields.passScore, numeric: true, cell: (row) => row.pass_score ?? '—' },
      ]}
      renderFields={(form, isEditing) => <SubjectFields form={form} isEditing={isEditing} />}
    />
  )
}
