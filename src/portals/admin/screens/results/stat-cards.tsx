import { KpiCard, KpiGrid, type KpiVariant } from '~/ui/kpi-card'

export interface Stat {
  label: string
  value: string
  detail?: string
  progress?: number
  variant?: KpiVariant
}

export function StatCards({
  items,
  columns,
  className,
}: {
  items: readonly Stat[]
  columns?: 3 | 4 | 5
  className?: string
}) {
  const resolved = columns ?? (items.length === 3 ? 3 : items.length === 4 ? 4 : 5)
  return (
    <KpiGrid columns={resolved} className={className}>
      {items.map((item) => (
        <KpiCard
          key={item.label}
          label={item.label}
          value={item.value}
          detail={item.detail}
          progress={item.progress}
          variant={item.variant}
        />
      ))}
    </KpiGrid>
  )
}
