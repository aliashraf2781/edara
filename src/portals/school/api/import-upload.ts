import { useMutation, useQueryClient } from '@tanstack/react-query'
import { schoolApi } from './client'
import { schoolKeys } from './keys'
import type { ImportReport } from './import-types'

export const IMPORT_MAX_BYTES = 10 * 1024 * 1024
export const IMPORT_EXTENSIONS = ['.xlsx', '.xls', '.csv']

export type UploadResultsInput = {
  file: File
  /**
   * The term the operator picked. Always sent when there is one: it wins over
   * whatever the sheet says, so a wrong-looking sheet still imports where the
   * operator told it to. Left out only when the school has no terms to pick,
   * or the server has not yet been asked.
   *
   * The grade and academic year below are only needed when a first attempt
   * came back 422 asking for one — some sheets (e.g. grades 1-2, which don't
   * split results by term at all) carry no detectable grade, and a sheet
   * with no "العام الدراسى ..." metadata line needs an explicit academic year
   * when the school also has none marked current.
   */
  termId?: string
  gradeId?: string
  academicYearId?: string
  /**
   * Year-end files of grades 1-2 carry both terms side by side; this writes
   * term 1 and term 2 in one upload. `termId` is not needed (and not sent).
   */
  allTerms?: boolean
  /**
   * All-or-nothing: a single problem row anywhere in the file means nothing is
   * imported. The failed import then lists every problem row it found.
   */
  strict?: boolean
}

/**
 * One step in the common case: the file plus the term the operator picked.
 * A `termId` that is sent always wins over whatever the sheet says; without
 * one the backend only imports when it can read the term confidently, and
 * otherwise answers 422 (see `readTermRequest`). The grade and academic year
 * are still read off the sheet and are only sent when a previous attempt
 * asked for one explicitly (see ImportsScreen's fallback picker).
 */
export function useUploadResults() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ file, gradeId, termId, academicYearId, allTerms, strict }: UploadResultsInput) => {
      const form = new FormData()
      form.append('file', file)
      if (strict) form.append('strict', '1')
      if (gradeId) form.append('grade_id', gradeId)
      if (allTerms) form.append('all_terms', '1')
      else if (termId) form.append('term_id', termId)
      if (academicYearId) form.append('academic_year_id', academicYearId)
      return schoolApi.upload<ImportReport>('/school/result-imports', form)
    },
    onSuccess: (report) => {
      client.setQueryData(schoolKeys.import(String(report.id)), report)
      // A single-call import can silently create almost anything it
      // doesn't find already set up — grade, educational stage, subjects,
      // exam period, classroom, students, enrollments — on top of the
      // results themselves (see the backend's ResultImportController
      // resolve*() methods). Invalidating the whole school cache, not
      // just imports/results/reports, is what keeps pickers like the
      // grade/term filters from showing stale options right after an
      // import that just created the very grade being filtered on.
      void client.invalidateQueries({ queryKey: schoolKeys.all })
    },
  })
}
