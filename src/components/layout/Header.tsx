import { Link, NavLink } from 'react-router-dom'
import clsx from 'clsx'
import { PixelMark } from './PixelMark'

const NAV = [
  { to: '/', label: 'Gallery', end: true },
  { to: '/upload', label: 'Upload', end: false },
  { to: '/about', label: 'About', end: false },
]

interface HeaderProps {
  /** Total assets in the library. Wired to the data layer in step 3. */
  assetCount: number
}

export function Header({ assetCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-6 gap-y-3 px-3 py-3 sm:px-4">
        <Link
          to="/"
          className="press flex items-center gap-3 text-ink no-underline"
        >
          <PixelMark />
          <span className="font-display text-display-md">RETRO STACK</span>
        </Link>

        <nav aria-label="Main" className="order-3 w-full sm:order-none sm:w-auto">
          <ul role="list" className="flex list-none items-center gap-2 p-0">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    clsx(
                      'press inline-block border-2 border-ink px-3 py-2 font-display text-display-sm text-ink no-underline',
                      isActive ? 'bg-highlight shadow-hard-sm' : 'bg-paper-2',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <p className="ml-auto m-0 font-mono text-body-sm">
          <span className="font-semibold">{assetCount}</span> assets
        </p>
      </div>
    </header>
  )
}
