import type { StudentDetail, StudentTermStats } from '~/portals/admin/api/school-data-types'
import { PrintWatermark, SeatWatermark } from '~/portals/admin/screens/print-watermark'
import { toArabicDigits } from '../arabic-digits'
import type { IssueDetails } from '../issue-details'
import { gradeLevelFromName, resolveGradeTrack, type SecondaryTrack } from '../grade-name'
import { ExtractFooter } from './extract-footer'
import { ExtractGrades } from './extract-grades'
import { ExtractInfo } from './extract-info'
import { ExtractTop } from './extract-top'
import { buildIdentity } from './identity'

interface ExtractPageProps {
  data: StudentDetail
  term: StudentTermStats
  gradeLevel: number | undefined
  gradeTrack: SecondaryTrack | undefined
  /** The international-education form (national identity subjects). */
  international: boolean
  academicYearId: string | undefined
  issue: IssueDetails
}

export function ExtractPage({ data, term, gradeLevel, gradeTrack, international, academicYearId, issue }: ExtractPageProps) {
  const effectiveLevel = gradeLevel ?? gradeLevelFromName(issue.gradeOrdinal)
  const effectiveTrack =
    gradeTrack ?? resolveGradeTrack({ gradeLevel: effectiveLevel, gradeName: issue.gradeOrdinal })
  const identity = buildIdentity({
    data,
    gradeLevel: effectiveLevel,
    gradeTrack: effectiveTrack,
    academicYearId,
    issue,
  })

  return (
    <div className="extract" dir="rtl" lang="ar">
      <div className="page">
        <PrintWatermark />
        <SeatWatermark value={toArabicDigits(identity.seatNo)} />
        <ExtractTop identity={identity} issue={issue} international={international} />
        <ExtractInfo identity={identity} round={issue.round} />
        <ExtractGrades subjects={term.subjects} gradeLevel={effectiveLevel} international={international} />
        <ExtractFooter issue={issue} />
      </div>
    </div>
  )
}
