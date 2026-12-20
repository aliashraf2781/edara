import type { ImportReport } from '~/portals/school/api/import-types'

export type BannerKind = 'processing' | 'stalled' | 'failed' | 'rolledBack' | 'clean' | 'partial'

/**
 * The backend processes an import's sheets on a queue worker, so the counts
 * can be zero because nothing has been written yet, not because the sheet was
 * empty. Treating that as clean would show a green "no errors" banner before
 * the import has even run.
 */
export function bannerKindOf(report: ImportReport, timedOut: boolean): BannerKind {
  if (report.status === 'processing' || report.status === 'previewing') return timedOut ? 'stalled' : 'processing'
  if (report.status === 'failed') return 'failed'
  if (report.status === 'rolled_back') return 'rolledBack'
  return report.invalid_rows === 0 ? 'clean' : 'partial'
}
