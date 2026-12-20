export function ChangeLink({ children, onClick }: { children: string; onClick: () => void }) {
  return (
    <button type="button" className="text-small font-medium text-ink underline underline-offset-4 hover:text-muted" onClick={onClick}>
      {children}
    </button>
  )
}
