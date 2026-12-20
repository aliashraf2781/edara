import { buildPrintHtml, findPrintSheet } from './print-document'

const PRINT_DELAY_MS = 100
const CLEANUP_FALLBACK_MS = 2000

function createHiddenFrame(): HTMLIFrameElement {
  const iframe = document.createElement('iframe')
  iframe.setAttribute('aria-hidden', 'true')
  Object.assign(iframe.style, {
    position: 'fixed',
    right: '0',
    bottom: '0',
    width: '0',
    height: '0',
    border: '0',
    opacity: '0',
    pointerEvents: 'none',
  })
  document.body.appendChild(iframe)
  return iframe
}

/**
 * Prints the on-screen form sheet without Chrome's default header/footer
 * (date, document title, URL). Those only fit in @page margins, so the
 * print document uses margin:0 and an empty <title>; the sheet is cloned
 * into an about:blank iframe so the URL line has nothing to show.
 */
export function printPage() {
  const printable = findPrintSheet()
  if (!printable) return window.print()

  const iframe = createHiddenFrame()
  const frameDoc = iframe.contentDocument
  const frameWin = iframe.contentWindow
  if (!frameDoc || !frameWin) {
    iframe.remove()
    return window.print()
  }

  frameDoc.open()
  frameDoc.write(buildPrintHtml(printable))
  frameDoc.close()
  frameDoc.title = ''

  const cleanup = () => iframe.remove()
  const trigger = async () => {
    // The sheet's font is a web font; print only once it has loaded.
    await frameDoc.fonts?.ready.catch(() => undefined)
    frameWin.focus()
    frameWin.addEventListener('afterprint', cleanup, { once: true })
    frameWin.print()
    window.setTimeout(cleanup, CLEANUP_FALLBACK_MS)
  }

  if (frameDoc.readyState === 'complete') window.setTimeout(trigger, PRINT_DELAY_MS)
  else iframe.addEventListener('load', () => window.setTimeout(trigger, PRINT_DELAY_MS), { once: true })
}
