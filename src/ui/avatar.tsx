import { cn } from './cn'

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl'
export type AvatarShape = 'rounded' | 'circle'

const SIZES: Record<AvatarSize, string> = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-small',
  lg: 'size-12 text-body',
  xl: 'size-16 text-h1',
}

interface AvatarProps {
  name: string
  src?: string | null
  size?: AvatarSize
  shape?: AvatarShape
  className?: string
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '—'
  if (parts.length === 1) return parts[0].slice(0, 1)
  return `${parts[0].slice(0, 1)}${parts[1].slice(0, 1)}`
}

export function Avatar({ name, src, size = 'md', shape = 'rounded', className }: AvatarProps) {
  const radius = shape === 'circle' ? 'rounded-pill' : 'rounded-compact'

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn('shrink-0 object-cover', SIZES[size], radius, className)}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center bg-inverted font-semibold text-inverted-foreground select-none',
        SIZES[size],
        radius,
        className,
      )}
    >
      {initialsOf(name)}
    </span>
  )
}
