export function ChangeLink({ children, onClick }: { children: string; onClick: () => void }) {
  return (
    <button type="button" className="text-small text-accent underline-offset-2 hover:underline" onClick={onClick}>
      {children}
    </button>
  )
}
