import { cn } from './cn'

interface LogoProps {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <img
      src="/topleft.png"
      alt=""
      aria-hidden="true"
      className={cn('shrink-0 object-contain', className)}
    />
  )
}
