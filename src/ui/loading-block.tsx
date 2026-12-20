import { Spinner } from './spinner'

export function LoadingBlock({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 text-ink">
      <Spinner label={label} />
      <p className="text-small text-muted">{label}</p>
    </div>
  )
}
