import { useDict } from '~/lib/i18n/use-dict'
import type { ImportReport } from '~/portals/school/api/import-types'
import { cn } from '~/ui/cn'
import { Icon } from '~/ui/icon'
import { importsText } from './imports.i18n'
import type { BannerKind } from './report-banner-kind'

const TONE_CLASS = {
  processing: 'border-accent/30 border-s-accent bg-accent/8 text-accent',
  clean: 'border-success/30 border-s-success bg-success/8 text-success',
  other: 'border-attention/30 border-s-attention bg-attention/8 text-attention',
} as const

const ICON = { processing: 'clock', clean: 'check' } as const

interface ReportBannerProps {
  report: ImportReport
  kind: BannerKind
}

export function ReportBanner({ report, kind }: ReportBannerProps) {
  const text = useDict(importsText)
  const messages: Record<BannerKind, string> = {
    processing: text.processingBanner,
    stalled: text.stalledBanner,
    failed: text.failedBanner,
    rolledBack: text.rolledBackBanner,
    clean: text.successBanner(report.valid_rows, report.imported_rows),
    partial: text.partialBanner(report.valid_rows, report.total_rows, report.invalid_rows),
  }
  const tone = kind === 'processing' || kind === 'clean' ? kind : 'other'

  return (
    <p className={cn('flex items-start gap-2 rounded-control border border-s-2 px-4 py-3 text-body', TONE_CLASS[tone])}>
      <Icon name={tone === 'other' ? 'alert' : ICON[tone]} className="size-4 shrink-0" />
      <span>{messages[kind]}</span>
    </p>
  )
}
