const YEAR_PATTERN = /(\d{4})/

/** The first calendar year inside an academic-year id (`year-2025`), or NaN. */
export const yearStartOf = (academicYearId: string | undefined) =>
  Number(academicYearId?.match(YEAR_PATTERN)?.[1] ?? NaN)

/** The year range an official document prints; empty strings when the id carries no year. */
export function yearRange(academicYearId: string | undefined) {
  const start = yearStartOf(academicYearId)
  return Number.isFinite(start) ? { from: String(start), to: String(start + 1) } : { from: '', to: '' }
}
