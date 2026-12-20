import { useAllExamPeriods } from '~/portals/school/api/exam-periods'
import { useTermCheck } from '~/portals/school/api/import-term-check'
import { useCurrentYearTerms } from '~/portals/school/api/use-term-options'
import { buildTermOptions } from './term-options'
import type { UploadForm } from './use-upload-form'

/** The term picker's options, the picked term, and the server's opinion of the file's term. */
export function useTermSelection(form: UploadForm) {
  const { file, termId, allTerms, termRequest } = form
  const terms = useAllExamPeriods()
  const { year: currentYear, options: schoolTermOptions } = useCurrentYearTerms()
  const termOptions = buildTermOptions(termRequest, schoolTermOptions)

  // The preview needs the picked term's academic year, which only the
  // school's own exam periods carry (the server's fallback list has no year).
  const pickedTerm = allTerms ? undefined : (terms.data ?? []).find((term) => term.id === termId)
  const termCheck = useTermCheck(
    file,
    pickedTerm ? { id: pickedTerm.id, academicYearId: pickedTerm.academic_year_id } : null,
  )
  const check = termCheck.data ?? null
  // The term the sheet names, as one of the school's own picks.
  const detectedTerm =
    check?.status === 'mismatch'
      ? check.availableTerms.find((term) => term.term !== null && term.term === check.detected?.term)
      : undefined

  // A term is always sent when there is anything to pick from. While the list
  // is still loading the button waits; if it failed to load, the upload is
  // not blocked and the server's 422 becomes the way to pick one.
  const termRequired =
    !allTerms && (termRequest !== null ? termOptions.length > 0 : terms.isPending || termOptions.length > 0)

  return { terms, currentYear, termOptions, pickedTerm, termCheck, check, detectedTerm, termRequired }
}

export type TermSelection = ReturnType<typeof useTermSelection>
