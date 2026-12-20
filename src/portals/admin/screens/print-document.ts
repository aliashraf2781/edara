interface PrintSheet {
  sheet: HTMLElement
  /** The extract is A4 landscape; the enrollment statement is A4 portrait. */
  landscape: boolean
}

const PRINT_RESET_CSS = `
  html, body{
    margin:0 !important;
    padding:0 !important;
    width:100%;
    height:100%;
    background:#fff;
  }
  body{ -webkit-print-color-adjust:exact; print-color-adjust:exact; }
  .extract-chrome, .statement-chrome{ display:none !important; }
`

/** The sheet currently on screen, or null when this page has none to print. */
export function findPrintSheet(): PrintSheet | null {
  const extractPage = document.querySelector<HTMLElement>('.extract .page')
  if (extractPage) return { sheet: extractPage, landscape: true }
  const statementSheet = document.querySelector<HTMLElement>('.statement .sheet')
  return statementSheet ? { sheet: statementSheet, landscape: false } : null
}

/** A standalone HTML document holding just the sheet, with the page's own styles. */
export function buildPrintHtml({ sheet, landscape }: PrintSheet): string {
  const wrapped = landscape
    ? `<div class="extract-screen"><div class="extract">${sheet.outerHTML}</div></div>`
    : `<div class="statement-screen"><div class="statement">${sheet.outerHTML}</div></div>`
  const styles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
    .map((node) => node.outerHTML)
    .join('\n')
  const pageRule = `@page{ size:A4 ${landscape ? 'landscape' : 'portrait'}; margin:0 !important; }`

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8" />
<title></title>
${styles}
<style>
  ${pageRule}
  ${PRINT_RESET_CSS}
</style>
</head>
<body>${wrapped}</body>
</html>`
}
