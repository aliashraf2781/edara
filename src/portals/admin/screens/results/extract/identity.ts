import type { StudentDetail } from '~/portals/admin/api/school-data-types'
import { toArabicDigits } from '../arabic-digits'
import type { IssueDetails } from '../issue-details'
import { academicYears, gradeAtLevel } from './grade-stage'

export type ExtractIdentity = {
  ordinal: string | undefined
  stageName: string | undefined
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
  international: boolean
  academicYearId: string | undefined
  issue: IssueDetails
}

/** What the form prints about the student: the record first, the officer's typed value as the fallback. */
export function buildIdentity({ data, gradeLevel, international, academicYearId, issue }: IdentityInput): ExtractIdentity {
  const { student, school } = data
  const current = gradeAtLevel(gradeLevel)
  const next = gradeAtLevel(gradeLevel === undefined ? undefined : gradeLevel + 1)
  const years = academicYears(academicYearId)

  return {
    ordinal: current?.ordinal || issue.gradeOrdinal || undefined,
    // The international form only exists for primary, so the stage is fixed
    // even when the grade level could not be read off the record.
    stageName: international ? 'الابتدائي' : current?.stage,
    nextOrdinal: next?.ordinal || issue.nextOrdinal || undefined,
    nextStageName: next?.stage,
    yearFrom: issue.yearFrom !== '' ? toArabicDigits(issue.yearFrom) : (years?.from ?? ''),
    yearTo: issue.yearTo !== '' ? toArabicDigits(issue.yearTo) : (years?.to ?? ''),
    seatNo: issue.seatNo !== '' ? issue.seatNo : student.seat_no,
    fullName: [student.first_name, student.father_name, student.family_name]
      .filter((part) => part !== '')
      .join(' '),
    schoolName: school.name,
  }
}
