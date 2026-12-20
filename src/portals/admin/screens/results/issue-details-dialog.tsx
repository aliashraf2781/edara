import { useState } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { Dialog } from '~/ui/dialog'
import { adminText } from '~/portals/admin/admin.i18n'
import { IssueFormFields } from './issue/issue-form-fields'
import { EMPTY_ISSUE_DETAILS, withTodayDefaults, type AutoFilledSlots, type IssueDetails } from './issue-details'
import { resultsText } from './results.i18n'

type IssueDetailsDialogProps = {
  /** Prefill when editing values already on the extract. */
  initial?: IssueDetails
  /** Slots the extract already filled — those stay off this form. */
  autoFilled?: AutoFilledSlots
  /** Promotion line only exists on the second term. */
  showPromotion?: boolean
  onClose: () => void
  /** Writes the fields onto the extract without opening the print dialog. */
  onApply: (details: IssueDetails) => void
  /** Writes the fields, then opens the browser print dialog. */
  onPrint: (details: IssueDetails) => void
}

/**
 * Mounted only while it is open. Pass `initial` when reopening an already
 * filled extract so the officer does not retype the same figures.
 */
export function IssueDetailsDialog({
  initial = EMPTY_ISSUE_DETAILS,
  autoFilled,
  showPromotion = false,
  onClose,
  onApply,
  onPrint,
}: IssueDetailsDialogProps) {
  const text = useDict(resultsText).issue
  const shell = useDict(adminText)
  const [values, setValues] = useState<IssueDetails>(() => {
    const base = withTodayDefaults(initial)
    if (!autoFilled) return base
    return {
      ...base,
      yearFrom: base.yearFrom || autoFilled.yearFrom,
      yearTo: base.yearTo || autoFilled.yearTo,
      seatNo: base.seatNo || autoFilled.seatNo,
    }
  })

  const change = (key: keyof IssueDetails, value: string) =>
    setValues((previous) => ({ ...previous, [key]: value }))

  return (
    <Dialog
      open
      onClose={onClose}
      title={text.title}
      footer={
        <>
          <Button onClick={onClose}>{shell.common.cancel}</Button>
          <Button onClick={() => onApply(EMPTY_ISSUE_DETAILS)}>{text.clear}</Button>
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
        <IssueFormFields values={values} onChange={change} autoFilled={autoFilled} showPromotion={showPromotion} />

        {/* Enter applies the values onto the extract, like the Apply button. */}
        <button type="submit" className="sr-only" tabIndex={-1}>
          {text.apply}
        </button>
      </form>
    </Dialog>
  )
}
