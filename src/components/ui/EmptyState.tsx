import type { ReactNode } from 'react'

interface EmptyStateProps {
  title: string
  children?: ReactNode
  action?: ReactNode
}

/** Empty states get direction, not an apology. */
export function EmptyState({ title, children, action }: EmptyStateProps) {
  return (
    <div className="my-line flex flex-col items-start gap-line border-2 border-dashed border-ink bg-paper p-line">
      <p className="m-0 -rotate-2 font-hand text-hand-lg text-pen-blue">{title}</p>
      {children ? <div className="m-0 max-w-[52ch] font-mono text-body">{children}</div> : null}
      {action}
    </div>
  )
}
