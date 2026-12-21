import { useRef, useState } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { SearchInput } from '~/ui/search-input'
import type { SchoolStudentRow } from '~/portals/admin/api/school-data-types'
import { documentsText } from '../documents/documents.i18n'
import { StudentSwitchDialog } from './student-switch-dialog'

interface StudentSwitcherProps {
  schoolCode: string
  /** Receives the student to open the same printed document for. */
  onPick: (student: SchoolStudentRow) => void
}

/**
 * A search box that hands the real search to a dialog: focusing it opens the
 * dialog, and what was typed carries over as the dialog's search.
 */
export function StudentSwitcher({ schoolCode, onPick }: StudentSwitcherProps) {
  const text = useDict(documentsText)
  const [isOpen, setIsOpen] = useState(false)
  const [typed, setTyped] = useState('')
  // The dialog hands focus back to the box when it closes, which must not reopen it.
  const skipNextFocus = useRef(false)

  const close = () => {
    skipNextFocus.current = true
    setTyped('')
    setIsOpen(false)
  }

  return (
    <>
      <SearchInput
        label={text.studentSearch}
        className="sm:min-w-56 sm:max-w-64"
        value={typed}
        onChange={(event) => {
          setTyped(event.target.value)
          setIsOpen(true)
        }}
        onFocus={() => {
          if (skipNextFocus.current) skipNextFocus.current = false
          else setIsOpen(true)
        }}
        onClick={() => setIsOpen(true)}
      />
      {isOpen ? (
        <StudentSwitchDialog schoolCode={schoolCode} initialSearch={typed} onClose={close} onPick={onPick} />
      ) : null}
    </>
  )
}
