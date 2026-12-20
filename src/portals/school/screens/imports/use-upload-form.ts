import { useRef, useState } from 'react'
import type { TermRequest } from '~/portals/school/api/import-term-readers'

/** Everything the operator has picked for the file being prepared. */
export function useUploadForm() {
  const fileInput = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [gradeId, setGradeId] = useState('')
  const [termId, setTermId] = useState('')
  const [academicYearId, setAcademicYearId] = useState('')
  // Year-end file with both terms side by side: no single term to pick.
  const [allTerms, setAllTerms] = useState(false)
  // Set only after a 422 asks for one explicitly — most sheets never need
  // these, so they stay hidden until the backend says it can't detect one.
  const [needsGrade, setNeedsGrade] = useState(false)
  const [needsAcademicYear, setNeedsAcademicYear] = useState(false)
  // Set when the server could not read the term off the sheet and no term was
  // sent: its sentence and the terms it offers replace the picker's defaults.
  const [termRequest, setTermRequest] = useState<TermRequest | null>(null)

  // Every file is its own upload: nothing picked for one may leak into the next.
  const clearPicks = () => {
    setFile(null)
    setGradeId('')
    setTermId('')
    setAcademicYearId('')
    setAllTerms(false)
    setNeedsGrade(false)
    setNeedsAcademicYear(false)
    setTermRequest(null)
    if (fileInput.current) fileInput.current.value = ''
  }

  const pickAllTerms = (checked: boolean) => {
    setAllTerms(checked)
    if (checked) setTermId('')
  }

  return {
    fileInput,
    file,
    setFile,
    gradeId,
    setGradeId,
    termId,
    setTermId,
    academicYearId,
    setAcademicYearId,
    allTerms,
    pickAllTerms,
    needsGrade,
    setNeedsGrade,
    needsAcademicYear,
    setNeedsAcademicYear,
    termRequest,
    setTermRequest,
    clearPicks,
  }
}

export type UploadForm = ReturnType<typeof useUploadForm>
