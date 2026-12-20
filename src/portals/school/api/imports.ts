import { useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { schoolApi } from './client'
import { schoolKeys } from './keys'
import { IMPORT_POLL_LIMIT_MS, IMPORT_POLL_MS, isImportPending, isImportStalled } from './import-status'
import type { ImportReport } from './import-types'

/**
 * Deletes an uploaded file together with the data it brought: its results and the students it
 * created. The school's structure is never touched; results under review or approved block it
 * (the server answers 422).
 */
export function useDeleteImport() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (id: string) =>
      schoolApi.del<{ removedResults: number; removedStudents: number }>(`/school/result-imports/${id}`),
    onSuccess: () => client.invalidateQueries({ queryKey: schoolKeys.all }),
  })
}

export function useImportHistory(perPage = 5) {
  const query = { page: 1, per_page: perPage }
  return useQuery({
    queryKey: schoolKeys.importList(query),
    queryFn: async ({ signal }) =>
      schoolApi.getPage<ImportReport>('/school/result-imports', query, { signal }, perPage),
    // Keeps the table honest while uploads are still being processed.
    refetchInterval: (q) =>
      q.state.data?.data.some((row) => isImportPending(row.status) && !isImportStalled(row)) ? IMPORT_POLL_MS : false,
    refetchOnWindowFocus: true,
  })
}

/**
 * The backend processes an import's rows on a queue worker, so the upload
 * response is "processing" with zeroed counts. Polls GET /result-imports/{id}
 * every few seconds until it is completed/failed, and stops after
 * IMPORT_POLL_LIMIT_MS — `timedOut` then lets the UI say so instead of
 * leaving zeros on screen.
 */
export function useImportReport(id: string) {
  // Remembers which import ran out of time, so switching to another one starts fresh without a reset effect.
  const [timedOutId, setTimedOutId] = useState('')
  const timedOut = id !== '' && timedOutId === id

  useEffect(() => {
    if (id === '') return
    const timer = window.setTimeout(() => setTimedOutId(id), IMPORT_POLL_LIMIT_MS)
    return () => window.clearTimeout(timer)
  }, [id])

  const query = useQuery({
    queryKey: schoolKeys.import(id),
    queryFn: ({ signal }) =>
      schoolApi.get<ImportReport>(`/school/result-imports/${id}`, undefined, { signal }),
    enabled: id !== '',
    refetchInterval: (q) => (isImportPending(q.state.data?.status) && !timedOut ? IMPORT_POLL_MS : false),
  })
  return { ...query, timedOut: timedOut && isImportPending(query.data?.status) }
}
