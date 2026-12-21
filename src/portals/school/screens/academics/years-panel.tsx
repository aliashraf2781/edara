import { useWatch, type UseFormReturn } from 'react-hook-form'
import { z } from 'zod'
import { formatDate, toDateInput } from '~/lib/format'
import { validationText } from '~/lib/forms/validation.i18n'
import { useLocale } from '~/lib/i18n/locale-context'
import { useDict } from '~/lib/i18n/use-dict'
import type { AcademicYear } from '~/portals/school/api/types'
import { DateRangePicker } from '~/ui/date-range-picker'
import { Field } from '~/ui/field'
import { Stamp } from '~/ui/stamp'
import { TextInput } from '~/ui/text-input'
import { academicsText } from './academics.i18n'
import { ResourcePanel } from './resource-panel'

const FIELDS = ['code', 'name', 'starts_on', 'ends_on'] as const

interface YearFormValues {
  code: string
  name: string
  starts_on: string
  ends_on: string
}

function YearRangeField({ form }: { form: UseFormReturn<YearFormValues> }) {
  const text = useDict(academicsText)
  const startsOn = useWatch({ control: form.control, name: 'starts_on' })
  const endsOn = useWatch({ control: form.control, name: 'ends_on' })
  const rangeError =
    form.formState.errors.starts_on?.message ?? form.formState.errors.ends_on?.message

  return (
    <Field label={text.fields.dateRange} error={rangeError} required>
      {(props) => (
        <DateRangePicker
          id={props.id}
          invalid={props['aria-invalid']}
          ariaDescribedBy={props['aria-describedby']}
          startValue={startsOn}
          endValue={endsOn}
          startLabel={text.fields.startsOn}
          endLabel={text.fields.endsOn}
          onRangeChange={(start, end) => {
            form.setValue('starts_on', start, { shouldValidate: true, shouldDirty: true })
            form.setValue('ends_on', end, { shouldValidate: true, shouldDirty: true })
          }}
        />
      )}
    </Field>
  )
}

export function YearsPanel() {
  const text = useDict(academicsText)
  const v = useDict(validationText)
  const { locale } = useLocale()

  const schema = z.object({
    code: z.string().trim().min(1, v.required),
    name: z.string().trim().min(1, v.required),
    starts_on: z.string().min(1, v.required),
    ends_on: z.string().min(1, v.required),
  })

  return (
    <ResourcePanel<AcademicYear, z.infer<typeof schema>>
      resource="academic-years"
      title={text.tabs.years}
      editable={false}
      empty={text.empty.years}
      schema={schema}
      fields={FIELDS}
      defaults={{ code: '', name: '', starts_on: '', ends_on: '' }}
      rowKey={(row) => row.id}
      rowLabel={(row) => row.name}
      toForm={(row) => ({
        code: row.code,
        name: row.name,
        starts_on: toDateInput(row.starts_on),
        ends_on: toDateInput(row.ends_on),
      })}
      columns={[
        { key: 'code', header: text.fields.code, cell: (row) => <span className="font-mono">{row.code}</span> },
        {
          key: 'name',
          header: text.fields.name,
          cell: (row) => (
            <span className="flex items-center gap-2">
              {row.name}
              {row.is_current ? <Stamp tone="success">{text.current}</Stamp> : null}
            </span>
          ),
        },
        { key: 'starts', header: text.fields.startsOn, numeric: true, cell: (row) => formatDate(row.starts_on, locale) },
        { key: 'ends', header: text.fields.endsOn, numeric: true, cell: (row) => formatDate(row.ends_on, locale) },
      ]}
      renderFields={(form) => (
        <>
          <Field label={text.fields.code} error={form.formState.errors.code?.message} required>
            {(props) => <TextInput {...props} {...form.register('code')} dir="ltr" className="font-mono" />}
          </Field>
          <Field label={text.fields.name} error={form.formState.errors.name?.message} required>
            {(props) => <TextInput {...props} {...form.register('name')} />}
          </Field>
          <YearRangeField form={form} />
        </>
      )}
    />
  )
}
