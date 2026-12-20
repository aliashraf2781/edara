import { Icon } from './icon'

interface ChipProps {
  label: string
  value: string
  onRemove: () => void
  removeLabel: string
}

export function FilterChip({ label, value, onRemove, removeLabel }: ChipProps) {
  return (
    <span className="inline-flex min-h-10 items-center gap-2 rounded-pill border border-line bg-sunken ps-3.5 pe-1.5 text-small text-ink">
      <span className="label-micro">{label}</span>
      <span className="font-medium">{value}</span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`${removeLabel}: ${label}`}
        className="flex size-8 items-center justify-center rounded-pill text-muted transition-colors duration-120 ease-out hover:bg-muted-surface hover:text-danger"
      >
        <Icon name="close" className="size-4" />
      </button>
    </span>
  )
}
