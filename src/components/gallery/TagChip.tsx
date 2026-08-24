import { Link } from 'react-router-dom'
import clsx from 'clsx'

interface TagChipProps {
  tag: string
  /** Given a route, the chip is a link into the filtered gallery. */
  to?: string
  selected?: boolean
  onClick?: () => void
  className?: string
}

const BASE =
  'inline-flex items-center rounded-chunk border-2 border-ink px-3 py-1 font-mono text-body-sm no-underline'

/** `#tag`, either a link into the filtered gallery or a toggle in the filter bar. */
export function TagChip({ tag, to, selected = false, onClick, className }: TagChipProps) {
  const classes = clsx(
    BASE,
    'press shadow-hard-sm hover:shadow-hard',
    selected ? 'bg-highlight text-ink' : 'bg-mint text-ink',
    className,
  )
  const label = `#${tag}`

  if (to) {
    return (
      <Link to={to} className={classes}>
        {label}
      </Link>
    )
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} aria-pressed={selected} className={classes}>
        {label}
      </button>
    )
  }

  return <span className={clsx(BASE, 'bg-mint text-ink shadow-hard-sm', className)}>{label}</span>
}
