export type ImportErrorCode =
  | 'duplicate_row'
  | 'unknown_student'
  | 'not_enrolled'
  | 'invalid_score'
  | 'invalid_rating'
  | 'processing_error'
  | 'no_classroom_available'
  | 'student_in_other_grade'
  | 'result_locked'
  | 'sheet_processing_failed'
  | 'strict_import_rejected'

export type ImportRowError = {
  row_number: number
  error_code: ImportErrorCode
  error_message: string
  row_payload: Record<string, unknown>
}

export type ImportReport = {
  id: string
  status: string
  file_name: string
  grade_id: string
  gradeDetectedFromSheet: boolean
  term_id: string
  termDetectedFromSheet: boolean
  created_at: string
  /** Student rows in the sheet. */
  total_rows: number
  /** Students whose every filled subject column imported cleanly. */
  valid_rows: number
  /** Students with at least one unusable cell. */
  invalid_rows: number
  /** Individual subject results written — not student count. */
  imported_rows: number
  /** New Student records created from sheet rows with an unrecognized code. */
  studentsCreated: number
  errors: ImportRowError[]
}
