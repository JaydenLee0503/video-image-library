import clsx from 'clsx'

export type TapeCorner = 'tl' | 'tr' | 'bl' | 'br' | 'top'
export type TapeTone = 'red' | 'mint' | 'highlight' | 'blue'

const TONE: Record<TapeTone, string> = {
  red: 'var(--color-riso-red)',
  mint: 'var(--color-mint)',
  highlight: 'var(--color-highlight)',
  blue: 'var(--color-pen-blue)',
}

const PLACEMENT: Record<TapeCorner, string> = {
  tl: '-top-3 -left-5 -rotate-[14deg]',
  tr: '-top-3 -right-5 rotate-[14deg]',
  bl: '-bottom-3 -left-5 rotate-[14deg]',
  br: '-bottom-3 -right-5 -rotate-[14deg]',
  top: '-top-3 left-1/2 -translate-x-1/2 -rotate-2',
}

interface TapeProps {
  corner?: TapeCorner
  tone?: TapeTone
  /** Strip length in px. */
  length?: number
  className?: string
}

/**
 * A strip of washi tape holding something to the page. Purely decorative, so
 * it is hidden from assistive tech.
 *
 * Deliberate exception to the 2px-ink-border rule: tape lies *on top* of the
 * paper rather than being an element on it, so it gets a translucent wash and
 * torn ends instead of an outline. A border here reads as a sticker, not tape.
 */
export function Tape({ corner = 'tl', tone = 'red', length = 96, className }: TapeProps) {
  return (
    <span
      aria-hidden="true"
      className={clsx('pointer-events-none absolute block h-[26px]', PLACEMENT[corner], className)}
      style={{
        width: `${length}px`,
        background: `
          repeating-linear-gradient(
            45deg,
            color-mix(in srgb, var(--color-ink) 7%, transparent) 0 4px,
            transparent 4px 9px
          ),
          color-mix(in srgb, ${TONE[tone]} 62%, transparent)`,
        // Torn ends, notched top and bottom.
        clipPath:
          'polygon(0 0, 100% 0, 95% 22%, 100% 45%, 94% 70%, 100% 100%, 0 100%, 5% 72%, 0 46%, 6% 24%)',
      }}
    />
  )
}
