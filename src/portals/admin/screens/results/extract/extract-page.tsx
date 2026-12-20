import type { StudentDetail, StudentTermStats } from '~/portals/admin/api/school-data-types'
import { PrintWatermark, SeatWatermark } from '~/portals/admin/screens/print-watermark'
import { toArabicDigits } from '../arabic-digits'
import type { IssueDetails } from '../issue-details'
import { ExtractFooter } from './extract-footer'
import { ExtractGrades } from './extract-grades'
import { ExtractInfo } from './extract-info'
import { ExtractTop } from './extract-top'
import { buildIdentity } from './identity'

interface ExtractPageProps {
  data: StudentDetail
  term: StudentTermStats
  gradeLevel: number | undefined
  /** The international-education form: primary only, three subjects. */
  international: boolean
  academicYearId: string | undefined
  issue: IssueDetails
}

export function ExtractPage({ data, term, gradeLevel, international, academicYearId, issue }: ExtractPageProps) {
  const identity = buildIdentity({ data, gradeLevel, international, academicYearId, issue })

  return (
    <div className="extract" dir="rtl" lang="ar">
      <div className="page">
        <PrintWatermark />
        <SeatWatermark value={toArabicDigits(identity.seatNo)} />
        <ExtractTop identity={identity} issue={issue} international={international} />
        <ExtractInfo identity={identity} round={issue.round} />
        <ExtractGrades subjects={term.subjects} gradeLevel={gradeLevel} international={international} />
        <ExtractFooter issue={issue} />
      </div>
    </div>
  )
}
