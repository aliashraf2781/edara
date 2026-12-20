import { useDict } from '~/lib/i18n/use-dict'
import { AcademicYearField, GradeField } from '~/portals/school/components/term-grade-fields'
import { schoolText } from '~/portals/school/school.i18n'
import { Icon } from '~/ui/icon'
import { importsText } from './imports.i18n'
import type { UploadForm } from './use-upload-form'

interface DetectionFallbackProps {
  form: UploadForm
  academicYearId: string
}

/** The grade and year pickers, shown only after the server said it could not read them off the sheet. */
export function DetectionFallback({ form, academicYearId }: DetectionFallbackProps) {
  const text = useDict(importsText)
  const shell = useDict(schoolText)
  const { needsGrade, needsAcademicYear } = form
  if (!needsGrade && !needsAcademicYear) return null

  return (
    <div className="flex flex-col gap-3 rounded-control border border-line border-s-2 border-s-attention bg-sunken px-4 py-3">
      <p className="flex items-center gap-2 text-small text-attention">
        <Icon name="alert" className="size-4" />
        {needsAcademicYear && !needsGrade ? text.yearDetectionFailed : text.detectionFailed}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:max-w-md">
        {needsAcademicYear ? (
          <AcademicYearField
            value={academicYearId}
            onChange={form.setAcademicYearId}
            placeholder={shell.pickers.pickYear}
            required
          />
        ) : null}
        {needsGrade ? (
          <GradeField value={form.gradeId} onChange={form.setGradeId} placeholder={shell.pickers.pickGrade} required />
        ) : null}
      </div>
    </div>
  )
}
