import type { ReactNode } from 'react'
import clsx from 'clsx'

export type BadgeTone = 'ink' | 'mint' | 'red' | 'highlight' | 'paper'

const TONE: Record<BadgeTone, string> = {
  ink: 'bg-ink text-paper',
  mint: 'bg-mint text-ink',
  red: 'bg-riso-red text-paper',
  highlight: 'bg-highlight text-ink',
  paper: 'bg-paper-2 text-ink',
}

interface BadgeProps {
  children: ReactNode
  tone?: BadgeTone
  className?: string
}

/** Small hard-edged chip: durations, file kinds, counts. Radius stays at 0. */
export function Badge({ children, tone = 'ink', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 border-2 border-ink px-2 py-1 font-display text-display-xs',
        TONE[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
