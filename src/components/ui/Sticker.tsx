import type { ReactNode } from 'react'
import clsx from 'clsx'

export type StickerTone = 'mint' | 'highlight' | 'red' | 'blue' | 'paper'

const TONE: Record<StickerTone, string> = {
  mint: 'bg-mint text-ink',
  highlight: 'bg-highlight text-ink',
  red: 'bg-riso-red text-paper on-dark',
  blue: 'bg-pen-blue text-paper on-dark',
  paper: 'bg-paper-2 text-ink',
}

interface StickerProps {
  children: ReactNode
  tone?: StickerTone
  /** Tilt in degrees. Pass rotationFromId() for anything list-rendered. */
  rotate?: number
  /** Renders a button and reports pressed state to assistive tech. */
  onClick?: () => void
  pressed?: boolean
  className?: string
}

/**
 * Chunky rounded label. Static by default; give it onClick and it becomes a
 * toggle button — that is how the gallery filter tabs are built.
 */
export function Sticker({
  children,
  tone = 'mint',
  rotate = 0,
  onClick,
  pressed,
  className,
}: StickerProps) {
  const classes = clsx(
    'inline-flex items-center gap-2 rounded-chunk border-2 border-ink px-4 py-2 font-display text-display-sm',
    pressed ? 'bg-highlight text-ink shadow-hard-sm' : TONE[tone],
    onClick && 'press cursor-pointer shadow-hard hover:shadow-hard-lg',
    !onClick && 'shadow-hard',
    className,
  )
  // The standalone `rotate` property, not `transform` — an inline transform
  // would override the .press:active depress and this would be the one control
  // in the system that doesn't move when pressed.
  const style = { rotate: rotate ? `${rotate}deg` : undefined }

  if (!onClick) {
    return (
      <span className={classes} style={style}>
        {children}
      </span>
    )
  }

  return (
    <button type="button" onClick={onClick} aria-pressed={pressed} className={classes} style={style}>
      {children}
    </button>
  )
}
