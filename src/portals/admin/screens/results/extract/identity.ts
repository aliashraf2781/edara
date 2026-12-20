import type { StudentDetail } from '~/portals/admin/api/school-data-types'
import { toArabicDigits } from '../arabic-digits'
import type { IssueDetails } from '../issue-details'
import { gradeLevelFromName, type SecondaryTrack } from '../grade-name'
import { academicYears, gradeAtLevel } from './grade-stage'

export type ExtractIdentity = {
  ordinal: string | undefined
  stageName: string | undefined
  track: SecondaryTrack | undefined
  nextOrdinal: string | undefined
  nextStageName: string | undefined
  yearFrom: string
  yearTo: string
  seatNo: string
  fullName: string
  schoolName: string
}

interface IdentityInput {
  data: StudentDetail
  gradeLevel: number | undefined
  gradeTrack: SecondaryTrack | undefined
  academicYearId: string | undefined
  issue: IssueDetails
}

/** What the form prints about the student: the record first, the officer's typed value as the fallback. */
export function buildIdentity({ data, gradeLevel, gradeTrack, academicYearId, issue }: IdentityInput): ExtractIdentity {
  const { student, school } = data
  const current = gradeAtLevel(gradeLevel)
  const next = gradeAtLevel(gradeLevel === undefined ? undefined : gradeLevel + 1)
  const manualNext = gradeAtLevel(gradeLevelFromName(issue.nextOrdinal))
  const years = academicYears(academicYearId)

  return {
    ordinal: current?.ordinal || issue.gradeOrdinal || undefined,
    stageName: current?.stage,
    track: gradeTrack,
    nextOrdinal: next?.ordinal || manualNext?.ordinal || issue.nextOrdinal || undefined,
    nextStageName: next?.stage || manualNext?.stage || undefined,
    yearFrom: issue.yearFrom !== '' ? toArabicDigits(issue.yearFrom) : (years?.from ?? ''),
    yearTo: issue.yearTo !== '' ? toArabicDigits(issue.yearTo) : (years?.to ?? ''),
    seatNo: issue.seatNo !== '' ? issue.seatNo : student.seat_no,
    fullName: [student.first_name, student.father_name, student.family_name]
      .filter((part) => part !== '')
      .join(' '),
    schoolName: school.name,
  }
}
