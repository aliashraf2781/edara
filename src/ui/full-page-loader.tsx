import { Spinner } from './spinner'

export function FullPageLoader({ label }: { label: string }) {
  return (
    <div className="flex min-h-dvh items-center justify-center gap-3 bg-paper text-ink">
      <Spinner label={label} />
      <p className="text-small text-muted">{label}</p>
    </div>
  )
}
