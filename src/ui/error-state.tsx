import { isApiError } from '~/lib/api/error'
import { Button } from './button'
import { Icon } from './icon'

interface ErrorStateLabels {
  title: string
  retry: string
  rateLimited: (seconds: number) => string
}

interface ErrorStateProps {
  error: unknown
  onRetry?: () => void
  labels: ErrorStateLabels
}

export function ErrorState({ error, onRetry, labels }: ErrorStateProps) {
  const apiError = isApiError(error) ? error : null
  const retryAfter = apiError?.retryAfterSeconds ?? null

  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-card border border-danger/35 bg-danger/8 p-6"
    >
      <p className="flex items-center gap-2 text-h2 font-semibold text-danger">
        <Icon name="alert" />
        {retryAfter === null ? labels.title : labels.rateLimited(retryAfter)}
      </p>
      <p className="text-small text-secondary-ink">
        {apiError?.message ?? (error instanceof Error ? error.message : labels.title)}
      </p>
      {onRetry ? <Button onClick={onRetry}>{labels.retry}</Button> : null}
    </div>
  )
}
