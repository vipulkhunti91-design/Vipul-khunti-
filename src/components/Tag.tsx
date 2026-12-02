export function Tag({ children }: { children: string }) {
  return (
    <li className="rounded-md border border-line/80 bg-surface/40 px-2.5 py-1 text-xs text-muted">
      {children}
    </li>
  )
}
