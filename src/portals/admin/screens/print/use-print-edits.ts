import { useState } from 'react'
import { flushSync } from 'react-dom'
import { printPage } from '../print-page'

/**
 * The values an officer types into a document's "fill in" dialog, and the
 * dialog's open state. `edits` stays null until they apply something, so the
 * document keeps following its source records until then.
 */
export function usePrintEdits<T>() {
  const [edits, setEdits] = useState<T | null>(null)
  const [isAsking, setIsAsking] = useState(false)

  const apply = (values: T | null) => {
    setEdits(values)
    setIsAsking(false)
  }

  const applyAndPrint = (values: T) => {
    // The values have to be on the page — and the dialog gone — before
    // the browser's print preview reads the DOM.
    flushSync(() => apply(values))
    printPage()
  }

  return { edits, isAsking, open: () => setIsAsking(true), close: () => setIsAsking(false), apply, applyAndPrint }
}
