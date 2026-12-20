import { useState } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import type { ImportRowError } from '~/portals/school/api/import-types'
import { Button } from '~/ui/button'
import { DataTable, type Column } from '~/ui/data-table'
import { Stamp } from '~/ui/stamp'
import { importsText } from './imports.i18n'

interface ReportErrorsTableProps {
  errors: readonly ImportRowError[]
}

export function ReportErrorsTable({ errors }: ReportErrorsTableProps) {
  const text = useDict(importsText)
  const [expanded, setExpanded] = useState<number | null>(null)

  const columns: readonly Column<ImportRowError>[] = [
    { key: 'row', header: text.errorColumns.row, numeric: true, cell: (row) => row.row_number },
    {
      key: 'code',
      header: text.errorColumns.code,
      cell: (row) => <Stamp tone="danger">{text.errorLabels[row.error_code] ?? row.error_code}</Stamp>,
    },
    { key: 'message', header: text.errorColumns.message, cell: (row) => row.error_message },
    {
      key: 'payload',
      header: text.errorColumns.payload,
      cell: (row) => {
        const isOpen = expanded === row.row_number
        return (
          <div className="flex flex-col items-start gap-2">
            <Button
              variant="ghost"
              onClick={() => setExpanded(isOpen ? null : row.row_number)}
              aria-expanded={isOpen}
            >
              {isOpen ? text.hidePayload : text.showPayload}
            </Button>
            {isOpen ? (
              <pre
                className="max-w-md overflow-x-auto rounded-control border border-line bg-sunken p-3 font-mono text-small text-muted"
                dir="ltr"
              >
                {JSON.stringify(row.row_payload, null, 2)}
              </pre>
            ) : null}
          </div>
        )
      },
    },
  ]

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-h1 font-semibold text-ink">{text.errorsTitle}</h2>
      <DataTable
        caption={text.errorsTitle}
        columns={columns}
        rows={errors}
        rowKey={(row) => String(row.row_number)}
        tall
        maxHeightClass="max-h-[28rem]"
      />
    </div>
  )
}
