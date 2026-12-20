import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm, type FieldValues, type Path, type Resolver } from 'react-hook-form'
import type { ZodType } from 'zod'
import { applyFieldErrors } from '~/lib/forms/apply-field-errors'
import { useDict } from '~/lib/i18n/use-dict'
import { useToast } from '~/ui/toast'
import { useSaveAcademic, type AcademicResource } from '~/portals/school/api/academics'
import { schoolText } from '~/portals/school/school.i18n'
import { academicsText } from './academics.i18n'

interface ResourceFormInput<T, F extends FieldValues> {
  resource: AcademicResource
  schema: ZodType<F, unknown>
  defaults: F
  toForm: (row: T) => F
  /** Transforms form values into the write payload. Defaults to identity. */
  toPayload?: (values: F, initial: F) => unknown
  fields: readonly Path<F>[]
  rowKey: (row: T) => string
}

/** The create/edit form of a reference resource: which row is open, its values, and saving. */
export function useResourceForm<T, F extends FieldValues>(input: ResourceFormInput<T, F>) {
  const { resource, schema, defaults, toForm, toPayload, fields, rowKey } = input
  const text = useDict(academicsText)
  const shell = useDict(schoolText)
  const { notify } = useToast()
  const save = useSaveAcademic<T>(resource)
  const [editing, setEditing] = useState<{ id: string | null } | null>(null)
  const [initial, setInitial] = useState<F>(defaults)
  const [formMessage, setFormMessage] = useState<string | null>(null)

  // The generic parameter cannot be proven to the resolver's own generics, so
  // the resolver is asserted once here rather than at each of the five panels.
  const form = useForm<F, unknown, F>({
    resolver: zodResolver(schema as never) as Resolver<F, unknown, F>,
    defaultValues: defaults as never,
  })

  const open = (row: T | null) => {
    const initialValues = row ? toForm(row) : defaults
    setFormMessage(null)
    setInitial(initialValues)
    form.reset(initialValues as never)
    setEditing({ id: row ? rowKey(row) : null })
  }

  const onSubmit = form.handleSubmit(async (values) => {
    if (!editing) return
    setFormMessage(null)
    try {
      await save.mutateAsync({ id: editing.id, values: toPayload ? toPayload(values, initial) : values })
      notify('success', editing.id === null ? text.created : text.saved)
      setEditing(null)
    } catch (error) {
      setFormMessage(applyFieldErrors(error, form.setError, fields, shell.error.title).formMessage)
    }
  })

  return { form, editing, formMessage, open, close: () => setEditing(null), onSubmit }
}
