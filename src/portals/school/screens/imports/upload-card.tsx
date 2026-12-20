import { useDict } from '~/lib/i18n/use-dict'
import { IMPORT_EXTENSIONS } from '~/portals/school/api/import-upload'
import type { ImportReport } from '~/portals/school/api/import-types'
import { yearLabel } from '~/portals/school/api/use-options'
import { Button } from '~/ui/button'
import { Card, CardBody, CardHeader } from '~/ui/card'
import { Field } from '~/ui/field'
import { FileDropzone } from '~/ui/file-dropzone'
import { Icon } from '~/ui/icon'
import { ProgressBar } from '~/ui/spinner'
import { AttentionNote } from './attention-note'
import { DetectionFallback } from './detection-fallback'
import { importsText } from './imports.i18n'
import { TermCheckNotice } from './term-check-notice'
import { TermPicker } from './term-picker'
import { TermRequestNotices } from './term-request-notices'
import type { TermSelection } from './use-term-selection'
import type { UploadForm } from './use-upload-form'

interface UploadCardProps {
  form: UploadForm
  selection: TermSelection
  academicYearId: string
  /** The earlier, still-valid import of a file with the same name, if any. */
  earlier: ImportReport | undefined
  isUploading: boolean
  onSubmit: () => void
  onViewReport: (id: string) => void
}

export function UploadCard({
  form,
  selection,
  academicYearId,
  earlier,
  isUploading,
  onSubmit,
  onViewReport,
}: UploadCardProps) {
  const text = useDict(importsText)
  const { file, termId, allTerms } = form
  const { pickedTerm, currentYear, termOptions, termRequired } = selection

  const isBlocked =
    file === null ||
    isUploading ||
    earlier !== undefined ||
    (form.needsGrade && form.gradeId === '') ||
    (termRequired && termId === '') ||
    (form.needsAcademicYear && academicYearId === '')

  return (
    <Card>
      <CardHeader title={text.uploadTitle} />
      <CardBody className="flex flex-col gap-4">
        <p className="max-w-prose text-small text-muted">{text.uploadHint}</p>

        <TermPicker form={form} selection={selection} isUploading={isUploading} />
        {file !== null && pickedTerm ? (
          <TermCheckNotice selection={selection} onSwitchTerm={form.setTermId} />
        ) : null}
        <TermRequestNotices form={form} selection={selection} />
        <DetectionFallback form={form} academicYearId={academicYearId} />

        <Field label={text.file} required>
          {(props) => (
            <FileDropzone
              id={props.id}
              inputRef={form.fileInput}
              file={file}
              accept={IMPORT_EXTENSIONS.join(',')}
              disabled={isUploading}
              ariaInvalid={props['aria-invalid']}
              ariaDescribedBy={props['aria-describedby']}
              labels={{
                prompt: text.dropPrompt,
                hint: text.fileHint,
                choose: text.chooseFile,
                clear: text.clearFile,
              }}
              onChange={form.setFile}
            />
          )}
        </Field>

        {earlier ? (
          <AttentionNote className="flex flex-wrap items-center gap-2">
            <Icon name="alert" className="size-4 shrink-0" />
            <span>{text.alreadyUploaded}</span>
            <Button variant="ghost" onClick={() => onViewReport(String(earlier.id))}>
              {text.view} #{earlier.id}
            </Button>
          </AttentionNote>
        ) : null}

        {file !== null && termId !== '' && !allTerms ? (
          <p className="rounded-control border border-line bg-sunken px-4 py-3 text-small text-ink" aria-live="polite">
            {text.uploadSummary(
              file.name,
              termOptions.find((option) => option.value === termId)?.label ?? '',
              pickedTerm && currentYear && pickedTerm.academic_year_id === currentYear.id
                ? yearLabel(currentYear)
                : null,
            )}
          </p>
        ) : null}

        {isUploading ? <ProgressBar label={text.uploading} /> : null}

        <div className="flex justify-end">
          <Button variant="primary" loading={isUploading} disabled={isBlocked} onClick={onSubmit}>
            <Icon name="upload" />
            {text.upload}
          </Button>
        </div>
      </CardBody>
    </Card>
  )
}
