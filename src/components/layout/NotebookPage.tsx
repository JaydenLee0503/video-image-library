import type { ReactNode } from 'react'
import clsx from 'clsx'

interface NotebookPageProps {
  children: ReactNode
  /** Handwritten note pinned in the right margin, e.g. an asset count. */
  marginNote?: ReactNode
  className?: string
}

/**
 * The signature surface: a sheet of ruled paper with a red margin rule and
 * three punched holes down the left gutter. Everything in the app sits on it.
 */
export function NotebookPage({ children, marginNote, className }: NotebookPageProps) {
  return (
    <div className="relative z-10 mx-auto w-full max-w-[1180px] px-3 py-line sm:px-4">
      <div
        className={clsx(
          'relative border-2 border-ink bg-paper-2 shadow-hard',
          className,
        )}
      >
        {/* Gutter: punch holes and the margin rule. Decorative only. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[14px] sm:w-[64px]"
        >
          <div className="absolute inset-y-0 right-0 w-[3px] bg-riso-red sm:w-[2px]" />
          <div className="hidden sm:block">
            <div className="punch absolute left-[20px] top-[22%]" />
            <div className="punch absolute left-[20px] top-1/2 -translate-y-1/2" />
            <div className="punch absolute left-[20px] top-[78%]" />
          </div>
        </div>

        {/* Ruled writing area. Vertical padding stays on the 28px rhythm. */}
        <div className="ruled py-line pl-[26px] pr-4 sm:pl-[88px] sm:pr-line">
          <div className="relative">
            {marginNote ? (
              <div className="pointer-events-none absolute -top-2 right-0 hidden -rotate-2 font-hand text-hand-lg text-pen-blue lg:block">
                {marginNote}
              </div>
            ) : null}
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
