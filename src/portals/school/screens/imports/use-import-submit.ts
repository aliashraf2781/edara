import { isApiError, isValidationError } from '~/lib/api/error'
import { validationText } from '~/lib/forms/validation.i18n'
import { useDict } from '~/lib/i18n/use-dict'
import { IMPORT_MAX_BYTES, useUploadResults } from '~/portals/school/api/import-upload'
import { readTermRequest } from '~/portals/school/api/import-term-readers'
import type { ImportReport } from '~/portals/school/api/import-types'
import { schoolText } from '~/portals/school/school.i18n'
import { useToast } from '~/ui/toast'
import { importsText } from './imports.i18n'
import type { UploadForm } from './use-upload-form'

const BYTES_PER_MB = 1024 * 1024
const MAX_MB = IMPORT_MAX_BYTES / BYTES_PER_MB

interface ImportSubmitInput {
  form: UploadForm
  academicYearId: string
  earlier: ImportReport | undefined
  onUploaded: (reportId: string) => void
}

const hasOtherFieldErrors = (error: unknown) =>
  isValidationError(error) && Object.keys(error.fieldErrors).some((key) => key !== 'term_id')

export function useImportSubmit({ form, academicYearId, earlier, onUploaded }: ImportSubmitInput) {
  const text = useDict(importsText)
  const shell = useDict(schoolText)
  const v = useDict(validationText)
  const { notify, notifyError } = useToast()
  const upload = useUploadResults()

  const handleError = (error: unknown) => {
    // 409: another import for this school is still running. Nothing was
    // written; the file is kept so the operator can retry.
    if (isApiError(error) && error.status === 409) return notify('danger', text.importBusy)

    // A sheet with no detectable grade/term or no academic-year line: reveal
    // the matching picker so the operator can retry immediately.
    if (isValidationError(error)) {
      if (error.fieldErrors.grade_id) form.setNeedsGrade(true)
      if (error.fieldErrors.academic_year_id) form.setNeedsAcademicYear(true)
    }
    const request = readTermRequest(error)
    if (request) {
      form.setTermRequest(request)
      // A pick the server's list does not contain would show as an empty
      // select while still being held in state and resent.
      const offered = request.availableTerms
      if (offered.length > 0 && !offered.some((term) => term.id === form.termId)) form.setTermId('')
      // The panel carries the server's sentence; a toast on top would only repeat it.
      if (!hasOtherFieldErrors(error)) return
    }
    notifyError(error, shell.error.title)
  }

  const submit = async () => {
    const { file, gradeId, termId, allTerms } = form
    if (!file) return notify('danger', text.noFile)
    if (earlier) return notify('danger', text.alreadyUploaded)
    if (file.size > IMPORT_MAX_BYTES) return notify('danger', v.fileTooLarge(MAX_MB))

    try {
      const response = await upload.mutateAsync({
        file,
        gradeId: gradeId || undefined,
        termId: termId || undefined,
        academicYearId: academicYearId || undefined,
        allTerms,
      })
      onUploaded(String(response.id))
      form.clearPicks()
    } catch (error) {
      handleError(error)
    }
  }

  return { submit, isUploading: upload.isPending, resetUpload: upload.reset }
}
