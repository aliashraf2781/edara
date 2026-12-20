import { useEffect, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useImportReport } from '~/portals/school/api/imports'
import { schoolKeys } from '~/portals/school/api/keys'

/**
 * Holds just the id — the report itself is read live, polling while the
 * backend's queue worker is still processing the import's sheets — so the
 * panel always reflects the latest fetched state instead of the upload
 * response's initial, still-zeroed snapshot.
 */
export function useSelectedReport() {
  const queryClient = useQueryClient()
  const [reportId, setReportId] = useState<string | null>(null)
  const live = useImportReport(reportId ?? '')
  const report = live.data ?? null
  const hasSettled = report !== null && report.status !== 'processing'

  useEffect(() => {
    // The grades, subjects and classrooms an upload creates only exist once
    // the queue worker finishes writing them, so the picker caches are stale
    // until the import leaves "processing".
    if (hasSettled) void queryClient.invalidateQueries({ queryKey: schoolKeys.all })
  }, [hasSettled, queryClient])

  return { reportId, setReportId, report, timedOut: live.timedOut }
}
