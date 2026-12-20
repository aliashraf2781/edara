interface BlankProps {
  value?: string
  className?: string
}

/**
 * A dotted rule that carries a value when there is one, and stays empty to be
 * filled in by hand when there is not.
 */
export function Blank({ value, className = '' }: BlankProps) {
  const filled = value !== undefined && value !== ''
  return (
    <span className={`blank ${filled ? 'filled ' : ''}${className}`.trim()}>
      {filled ? value : null}
    </span>
  )
}
