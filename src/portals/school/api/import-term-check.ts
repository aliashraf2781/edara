import { useQuery } from '@tanstack/react-query'
import { schoolApi } from './client'
import { schoolKeys } from './keys'
import { readTermCheck } from './import-term-readers'

/**
 * Asks the server which term the sheet looks like it is for, so a wrong pick
 * can be flagged before uploading. Advice only: it never blocks anything, and
 * any failure (bad file, offline, 422) is swallowed, since the real upload
 * reports its own errors. Keyed by the file's identity and the term so each
 * new pair is checked once; the server writes nothing for a preview.
 */
export function useTermCheck(file: File | null, term: { id: string; academicYearId: string } | null) {
  return useQuery({
    queryKey: [
      ...schoolKeys.imports(),
      'term-check',
      file?.name,
      file?.size,
      file?.lastModified,
      term?.id,
    ] as const,
    queryFn: async ({ signal }) => {
      const form = new FormData()
      form.append('file', file as File)
      form.append('exam_period_id', (term as { id: string }).id)
      form.append('academic_year_id', (term as { academicYearId: string }).academicYearId)
      const data = await schoolApi.upload<unknown>('/school/result-imports/preview', form, { signal })
      return readTermCheck(data)
    },
    enabled: file !== null && term !== null && term.academicYearId !== '',
    retry: false,
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  })
}
