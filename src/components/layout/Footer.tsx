import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="relative z-10 mt-line border-t-2 border-ink bg-paper-2">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-start justify-between gap-line px-3 py-line sm:px-4">
        <div>
          <p className="m-0 font-display text-display-sm">RETRO STACK</p>
          <p className="m-0 mt-2 font-mono text-body-sm">
            Images and clips, generated and catalogued.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul role="list" className="flex list-none flex-col gap-2 p-0 font-mono text-body-sm sm:flex-row sm:gap-6">
            <li>
              <Link to="/" className="text-pen-blue underline">Gallery</Link>
            </li>
            <li>
              <Link to="/upload" className="text-pen-blue underline">Upload</Link>
            </li>
            <li>
              <Link to="/about" className="text-pen-blue underline">Licence and terms</Link>
            </li>
          </ul>
        </nav>

        <p className="m-0 max-w-[22ch] rotate-2 font-hand text-hand text-pen-blue">
          Every asset here is a placeholder until the backend lands.
        </p>
      </div>
    </footer>
  )
}
