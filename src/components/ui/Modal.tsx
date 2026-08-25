import { useCallback, useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import clsx from 'clsx'
import { Button } from './Button'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  /** Left/right arrow keys, used by the gallery lightbox to walk the set. */
  onPrev?: () => void
  onNext?: () => void
  className?: string
}

/**
 * Focus-trapped dialog rendered into document.body. Escape closes, Tab cycles
 * inside the panel, focus returns to whatever opened it.
 */
export function Modal({ open, onClose, title, children, onPrev, onNext, className }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const restoreRef = useRef<HTMLElement | null>(null)
  const titleId = useId()

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      // Don't steal arrow keys from anything the user is typing in.
      const target = event.target as HTMLElement | null
      const typing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable === true

      if (!typing && event.key === 'ArrowLeft' && onPrev) {
        event.preventDefault()
        onPrev()
        return
      }

      if (!typing && event.key === 'ArrowRight' && onNext) {
        event.preventDefault()
        onNext()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (focusable.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey && (active === first || active === panelRef.current)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    },
    [onClose, onPrev, onNext],
  )

  // Open/close only. Kept apart from the key listener below because onPrev and
  // onNext are usually inline arrows: rerunning this on every parent render
  // would re-capture the restore target and pull focus back to the top of the
  // panel each time the lightbox stepped to another asset.
  useEffect(() => {
    if (!open) return

    restoreRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null

    const panel = panelRef.current
    const firstFocusable = panel?.querySelector<HTMLElement>(FOCUSABLE)
    ;(firstFocusable ?? panel)?.focus()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
      restoreRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, handleKeyDown])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-line">
      {/* Scrim. Clicking it closes; it is not a control, so it stays hidden
          from assistive tech and Escape does the same job. */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[color-mix(in_srgb,var(--color-ink)_78%,transparent)]"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={clsx(
          'relative z-10 flex max-h-full w-full max-w-[980px] flex-col border-2 border-ink bg-paper-2 shadow-hard-lg',
          className,
        )}
      >
        <div className="flex items-center justify-between gap-4 border-b-2 border-ink bg-paper px-4 py-3">
          <h2 id={titleId} className="m-0 font-display text-display-sm">
            {title}
          </h2>
          <Button size="sm" onClick={onClose} aria-label="Close dialog">
            Close
          </Button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-line">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
