import { Link } from 'react-router-dom'
import { buttonClasses } from '../components/ui/buttonClasses'
import { useDocumentTitle } from '../lib/useDocumentTitle'

/** A page torn out of the notebook: ragged bottom edge, nothing underneath. */
export function NotFound() {
  useDocumentTitle('Page not found')

  return (
    <div className="relative z-10 mx-auto w-full max-w-[1180px] px-3 py-line sm:px-4">
      <div className="torn ruled border-2 border-ink bg-paper-2 px-6 py-line sm:px-line">
        <div className="max-w-[52ch]">
          <h1 className="m-0 font-display text-display-md">PAGE TORN OUT</h1>

          <p className="m-0 mt-line font-mono text-body-lg">
            There is nothing filed at this address. It may have been renamed, or
            the link may have been copied wrong.
          </p>

          <p className="m-0 mt-line -rotate-2 font-hand text-hand-lg text-pen-blue">
            the rest of this page is missing
          </p>

          <div className="mt-line flex flex-wrap gap-4 pb-line">
            <Link to="/" className={buttonClasses({ variant: 'primary' })}>
              Back to the gallery
            </Link>
            <Link to="/about" className={buttonClasses({ variant: 'secondary' })}>
              What this is
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
