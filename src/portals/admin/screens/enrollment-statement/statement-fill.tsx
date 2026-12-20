export function StatementFill({ value, className = '' }: { value?: string; className?: string }) {
  return <span className={`fill ${className}`.trim()}>{value || null}</span>
}
