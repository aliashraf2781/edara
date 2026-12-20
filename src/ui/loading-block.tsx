import { Spinner } from './spinner'

/** The standard "something is loading" row: a spinner and its label. */
export function LoadingBlock({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 text-muted">
      <Spinner className="text-accent" label={label} />
      <p className="text-small">{label}</p>
    </div>
  )
}
