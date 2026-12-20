import { useDict } from '~/lib/i18n/use-dict'
import { Icon } from '~/ui/icon'
import { AttentionNote } from './attention-note'
import { importsText } from './imports.i18n'
import type { TermSelection } from './use-term-selection'
import type { UploadForm } from './use-upload-form'

interface TermRequestNoticesProps {
  form: UploadForm
  selection: TermSelection
}

/** Why no term is selected: the list failed to load, or the server could not read one off the sheet. */
export function TermRequestNotices({ form, selection }: TermRequestNoticesProps) {
  const text = useDict(importsText)
  const { termRequest, termId } = form

  return (
    <>
      {selection.terms.isError && termRequest === null ? (
        <p className="flex items-center gap-2 text-small text-attention">
          <Icon name="alert" className="size-4 shrink-0" />
          {text.termLoadFailed}
        </p>
      ) : null}

      {termRequest && termId === '' ? (
        <AttentionNote className="flex items-start gap-2">
          <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
          <span>
            {selection.termOptions.length === 0 ? text.termNoOptions : (termRequest.message ?? text.termUnclear)}
          </span>
        </AttentionNote>
      ) : null}
    </>
  )
}
