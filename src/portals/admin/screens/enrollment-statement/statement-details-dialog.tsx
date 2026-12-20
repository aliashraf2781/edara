import { useState } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Dialog } from '~/ui/dialog'
import { adminText } from '~/portals/admin/admin.i18n'
import { statementText } from './enrollment-statement.i18n'
import { withTodayDates, type StatementDetails } from './statement-details'
import { StatementFormFields } from './statement-form-fields'

interface StatementDetailsDialogProps {
  initial: StatementDetails
  onClose: () => void
  /** Drops every edit and goes back to the school's records. */
  onReset: () => void
  /** Writes the fields onto the statement without opening the print dialog. */
  onApply: (details: StatementDetails) => void
  /** Writes the fields, then opens the browser print dialog. */
  onPrint: (details: StatementDetails) => void
}

/** Mounted only while it is open. */
export function StatementDetailsDialog({ initial, onClose, onReset, onApply, onPrint }: StatementDetailsDialogProps) {
  const text = useDict(statementText).dialog
  const shell = useDict(adminText)
  const [values, setValues] = useState<StatementDetails>(() => withTodayDates(initial))

  const change = (key: keyof StatementDetails, value: string) =>
    setValues((previous) => ({ ...previous, [key]: value }))

  return (
    <Dialog
      open
      onClose={onClose}
      title={text.title}
      footer={
        <>
          <Button onClick={onClose}>{shell.common.cancel}</Button>
          <Button onClick={onReset}>{text.reset}</Button>
          <Button onClick={() => onApply(values)}>{text.apply}</Button>
          <Button variant="primary" onClick={() => onPrint(values)}>
            {text.print}
          </Button>
        </>
      }
    >
      <p className="text-small text-muted">{text.description}</p>

      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          onApply(values)
        }}
      >
        <StatementFormFields values={values} onChange={change} />

        {/* Enter applies the values onto the statement, like the Apply button. */}
        <button type="submit" className="sr-only" tabIndex={-1}>
          {text.apply}
        </button>
      </form>
    </Dialog>
  )
}
