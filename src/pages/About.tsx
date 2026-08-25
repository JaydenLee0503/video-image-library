import { Link } from 'react-router-dom'
import { NotebookPage } from '../components/layout/NotebookPage'
import { getAssets } from '../lib/assets'
import { buttonClasses } from '../components/ui/buttonClasses'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function About() {
  useDocumentTitle('About')
  const total = getAssets().length

  return (
    <NotebookPage marginNote="read this bit">
      <h1 className="m-0 font-display text-display-md">ABOUT</h1>

      <p className="m-0 mt-line max-w-[62ch] font-mono text-body-lg">
        Retro Stack is a working library of generated images and video clips.
        Everything is catalogued with the prompt that made it, so you can find a
        result, take it, and regenerate a variation without hunting for the
        recipe.
      </p>

      <h2 className="m-0 mt-line font-display text-display-sm">WHAT IS IN IT</h2>
      <p className="m-0 mt-3 max-w-[62ch] font-mono text-body">
        {total} assets right now — stills and short loops, mostly texture,
        architecture, street and studio work. Every entry carries dimensions,
        file size, tags and the generation prompt.
      </p>
      <p className="m-0 mt-line">
        <Link to="/" className={buttonClasses({ variant: 'primary' })}>
          Browse the gallery
        </Link>
      </p>

      <h2 className="m-0 mt-line font-display text-display-sm">LICENCE</h2>
      <p className="m-0 mt-3 max-w-[62ch] font-mono text-body">
        Assets are released for commercial and non-commercial use, including
        modification and redistribution as part of a larger work. No attribution
        is required, though it is welcome.
      </p>
      <ul className="m-0 mt-3 max-w-[62ch] list-disc pl-6 font-mono text-body">
        <li className="mt-2">Use them in client work, products, and print.</li>
        <li className="mt-2">Edit, crop, recolour, and composite them freely.</li>
        <li className="mt-2">
          Do not resell them unmodified as stock, or as part of a competing asset
          library.
        </li>
        <li className="mt-2">
          Do not present generated people or places as real in journalism,
          advertising, or identity documents.
        </li>
      </ul>

      <h2 className="m-0 mt-line font-display text-display-sm">GENERATION</h2>
      <p className="m-0 mt-3 max-w-[62ch] font-mono text-body">
        Everything here is machine generated. Nothing depicts a real person,
        place, or event, and no asset should be treated as evidence of one.
      </p>

      <h2 className="m-0 mt-line font-display text-display-sm">STATE OF THE BUILD</h2>
      <p className="m-0 mt-3 max-w-[62ch] border-2 border-ink bg-highlight p-3 font-mono text-body">
        This is the front end only. The catalogue reads from a local mock file,
        the upload screen validates but does not send, and download links point
        at third-party placeholders. Swapping in a real API is a change to one
        module — <code className="font-mono">src/lib/assets.ts</code>.
      </p>

      <p className="m-0 mt-line -rotate-2 font-hand text-hand-lg text-pen-blue">
        placeholder imagery, real interface
      </p>
    </NotebookPage>
  )
}
