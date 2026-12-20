import type { UseQueryResult } from '@tanstack/react-query'
import { useDict } from '~/lib/i18n/use-dict'
import { ErrorState } from '~/ui/error-state'
import { LoadingBlock } from '~/ui/loading-block'
import type { StudentTermSubject } from '~/portals/school/api/types'
import { TermField } from '~/portals/school/components/term-grade-fields'
import { schoolText } from '~/portals/school/school.i18n'
import { ReportCardTable } from './report-card-table'
import { studentsText } from './students.i18n'

interface StudentReportSectionProps {
  termId: string
  onTermChange: (termId: string) => void
  /** Fetched by the screen, so it starts together with the student request. */
  report: UseQueryResult<{ subjects: StudentTermSubject[] }>
}

/** The student's report card for whichever term is picked. */
export function StudentReportSection({ termId, onTermChange, report }: StudentReportSectionProps) {
  const text = useDict(studentsText).reportCard
  const shell = useDict(schoolText)

  const renderCard = () => {
    if (termId === '') return null
    if (report.isError) {
      return <ErrorState error={report.error} onRetry={() => void report.refetch()} labels={shell.error} />
    }
    if (report.isPending) return <LoadingBlock label={shell.guard.loading} />
    return <ReportCardTable subjects={report.data.subjects} />
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-h1 font-semibold text-ink">{text.title}</h2>
        <p className="text-small text-muted">{text.description}</p>
      </div>
      <TermField value={termId} onChange={onTermChange} placeholder={text.pickTerm} className="max-w-xs" />
      {renderCard()}
    </div>
  )
}
