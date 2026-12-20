import { cn } from '~/ui/cn'

/** A bordered call-out for something the operator has to act on; layout classes come from the caller. */
export function AttentionNote({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      role="alert"
      className={cn(
        'rounded-control border border-line border-s-2 border-s-attention bg-sunken px-4 py-3 text-small text-attention',
        className,
      )}
      {...props}
    />
  )
}
