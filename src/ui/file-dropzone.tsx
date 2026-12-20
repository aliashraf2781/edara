import { useRef, useState, type DragEvent, type RefObject } from 'react'
import { cn } from './cn'
import { Icon } from './icon'

interface FileDropzoneLabels {
  prompt: string
  hint: string
  choose: string
  clear: string
}

interface FileDropzoneProps {
  id?: string
  file: File | null
  accept: string
  disabled?: boolean
  inputRef?: RefObject<HTMLInputElement | null>
  ariaInvalid?: boolean
  ariaDescribedBy?: string
  labels: FileDropzoneLabels
  onChange: (file: File | null) => void
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(1)} KB`
  return `${(kb / 1024).toFixed(1)} MB`
}

export function FileDropzone({
  id,
  file,
  accept,
  disabled = false,
  inputRef,
  ariaInvalid,
  ariaDescribedBy,
  labels,
  onChange,
}: FileDropzoneProps) {
  const localRef = useRef<HTMLInputElement>(null)
  const ref = inputRef ?? localRef
  const [dragging, setDragging] = useState(false)

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setDragging(false)
    if (disabled) return
    const dropped = event.dataTransfer.files?.[0]
    if (dropped) onChange(dropped)
  }

  const handleClear = () => {
    if (ref.current) ref.current.value = ''
    onChange(null)
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault()
        if (!disabled) setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={cn(
        'flex flex-col gap-3 rounded-compact border border-dashed p-5 transition-colors duration-120 ease-out',
        dragging ? 'border-primary bg-accent/25' : 'border-line-strong bg-sunken/60',
        ariaInvalid && 'border-danger bg-danger/5',
        disabled && 'opacity-50',
      )}
    >
      <input
        id={id}
        ref={ref}
        type="file"
        accept={accept}
        disabled={disabled}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
        onChange={(event) => onChange(event.target.files?.[0] ?? null)}
        className="sr-only"
      />

      {file ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-control bg-primary text-primary-foreground">
              <Icon name="sheet" />
            </span>
            <div className="flex min-w-0 flex-col">
              <p className="truncate text-small font-semibold text-ink" dir="auto">
                {file.name}
              </p>
              <p className="font-mono text-xs text-muted" dir="ltr">
                {formatSize(file.size)}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={disabled}
            onClick={handleClear}
            aria-label={labels.clear}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-control border border-line bg-surface px-3 text-small text-ink transition-colors duration-120 ease-out hover:bg-muted-surface hover:text-danger"
          >
            <Icon name="close" className="size-4" />
            <span>{labels.clear}</span>
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-2 text-center sm:flex-row sm:justify-between sm:text-start">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-compact bg-surface text-ink">
              <Icon name="fileUp" className="size-5" />
            </span>
            <div className="flex flex-col gap-0.5">
              <p className="text-small font-semibold text-ink">{labels.prompt}</p>
              <p className="text-xs text-muted">{labels.hint}</p>
            </div>
          </div>

          <button
            type="button"
            disabled={disabled}
            onClick={() => ref.current?.click()}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control border border-line bg-surface px-4 text-small font-medium text-ink transition-colors duration-120 ease-out hover:bg-muted-surface"
          >
            <Icon name="upload" className="size-4" />
            <span>{labels.choose}</span>
          </button>
        </div>
      )}
    </div>
  )
}
