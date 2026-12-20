import { Spinner } from '~/ui/spinner'

export function PrintLoading({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 p-8 text-muted">
      <Spinner className="text-accent" label={label} />
      <p className="text-small">{label}</p>
    </div>
  )
}
