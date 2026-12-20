import type { ImportReport } from './import-types'

/** Poll every 4s while an import is queued/processing, give up after 3 minutes. */
export const IMPORT_POLL_MS = 4000
export const IMPORT_POLL_LIMIT_MS = 3 * 60 * 1000

/** "processing" means queued or being processed — its counts are not final. */
export const isImportPending = (status: string | undefined) => status === 'processing' || status === 'previewing'

/** True when a still-pending import has been waiting longer than the polling limit. */
export const isImportStalled = (report: Pick<ImportReport, 'status' | 'created_at'>, now = Date.now()) => {
  if (!isImportPending(report.status)) return false
  const created = Date.parse(report.created_at)
  return Number.isFinite(created) && now - created > IMPORT_POLL_LIMIT_MS
}
