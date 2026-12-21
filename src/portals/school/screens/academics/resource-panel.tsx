import { useState, type ReactNode } from 'react'
import type { FieldValues, Path, UseFormReturn } from 'react-hook-form'
import type { ZodType } from 'zod'
import type { QueryParams } from '~/lib/api/query'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { DataTable, type Column } from '~/ui/data-table'
import { EmptyState } from '~/ui/empty-state'
import { ErrorState } from '~/ui/error-state'
import { Icon } from '~/ui/icon'
import { useAcademicList, type AcademicResource } from '~/portals/school/api/academics'
import { schoolText } from '~/portals/school/school.i18n'
import { academicsText } from './academics.i18n'
import { DeleteResourceDialog } from './delete-resource-dialog'
import { ResourceDrawer } from './resource-drawer'
import { useResourceForm } from './use-resource-form'

type ResourcePanelProps<T, F extends FieldValues> = {
  resource: AcademicResource
  title: string
  /** Extra list filters, e.g. `?grade_id=` when a parent is selected. */
  query?: QueryParams
  columns: readonly Column<T>[]
  rowKey: (row: T) => string
  rowLabel: (row: T) => string
  schema: ZodType<F, unknown>
  defaults: F
  toForm: (row: T) => F
  /** Transforms form values into the write payload. Defaults to identity. */
  toPayload?: (values: F, initial: F) => unknown
  fields: readonly Path<F>[]
  renderFields: (form: UseFormReturn<F, unknown, F>, isEditing: boolean) => ReactNode
  /** Writes are hidden, not greyed, for teacher and data-entry roles. */
  editable: boolean
  empty: { title: string; body: string }
}

/**
 * One table plus one create/edit drawer, reused by all five reference
 * resources. Only the columns, the schema and the fields differ.
 */
export function ResourcePanel<T, F extends FieldValues>(props: ResourcePanelProps<T, F>) {
  // React Hook Form mutates `form.formState` in place, so the compiler would
  // cache the fields' JSX and validation errors would never appear.
  'use no memo'
  const { resource, title, query, columns, rowKey, rowLabel, renderFields, editable, empty } = props
  const text = useDict(academicsText)
  const shell = useDict(schoolText)
  const list = useAcademicList<T>(resource, query ?? {})
  const resourceForm = useResourceForm<T, F>(props)
  const [removing, setRemoving] = useState<T | null>(null)

  const actionColumn: Column<T> = {
    key: 'actions',
    header: shell.common.edit,
    headClassName: 'sr-only',
    cell: (row) => (
      <div className="flex items-center justify-end gap-1" onClick={(event) => event.stopPropagation()}>
        <Button variant="ghost" onClick={() => resourceForm.open(row)}>
          <Icon name="pencil" className="size-4" />
          {shell.common.edit}
        </Button>
        <Button variant="ghost" destructive onClick={() => setRemoving(row)}>
          <Icon name="trash" className="size-4" />
        </Button>
      </div>
    ),
  }

  if (list.isError) {
    return <ErrorState error={list.error} onRetry={() => void list.refetch()} labels={shell.error} />
  }

  return (
    <div className="flex flex-col gap-4">
      {editable ? (
        <div className="flex justify-end">
          <Button variant="primary" onClick={() => resourceForm.open(null)}>
            <Icon name="plus" />
            {shell.common.create}
          </Button>
        </div>
      ) : null}

      <DataTable
        caption={title}
        columns={editable ? [...columns, actionColumn] : columns}
        rows={list.data ?? []}
        rowKey={rowKey}
        isLoading={list.isLoading}
        empty={
          <EmptyState
            title={empty.title}
            description={editable ? empty.body : text.readOnlyEmpty}
            action={
              editable ? (
                <Button variant="primary" onClick={() => resourceForm.open(null)}>
                  {shell.common.create}
                </Button>
              ) : null
            }
          />
        }
      />

      <ResourceDrawer
        editing={resourceForm.editing}
        title={title}
        formMessage={resourceForm.formMessage}
        isSubmitting={resourceForm.form.formState.isSubmitting}
        onClose={resourceForm.close}
        onSubmit={resourceForm.onSubmit}
      >
        {renderFields(resourceForm.form, Boolean(resourceForm.editing?.id))}
      </ResourceDrawer>

      <DeleteResourceDialog
        resource={resource}
        row={removing}
        rowKey={rowKey}
        rowLabel={rowLabel}
        onClose={() => setRemoving(null)}
      />
    </div>
  )
}
