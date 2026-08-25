import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { NotebookPage } from '../components/layout/NotebookPage'
import { AssetView } from '../components/asset/AssetView'
import { Button } from '../components/ui/Button'
import { NotFound } from './NotFound'
import { filterAssets, getAssetById } from '../lib/assets'
import { useCopy } from '../lib/useCopy'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function AssetDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { copied, copy } = useCopy()
  const asset = id ? getAssetById(id) : undefined
  useDocumentTitle(asset ? asset.title : 'Page not found')

  // Prev/next walk the library in its default order, so the arrows here match
  // what the gallery shows on a first visit.
  const ordered = useMemo(() => filterAssets(), [])
  const index = ordered.findIndex((item) => item.id === id)
  const previous = index > 0 ? ordered[index - 1] : ordered[ordered.length - 1]
  const next = index >= 0 && index < ordered.length - 1 ? ordered[index + 1] : ordered[0]

  if (!asset) return <NotFound />

  return (
    <NotebookPage marginNote={`no. ${index + 1}`}>
      <p className="m-0 font-mono text-body-sm">
        <Link to="/" className="text-pen-blue underline">
          Gallery
        </Link>{' '}
        / {asset.id}
      </p>

      <h1 className="m-0 mt-3 font-display text-display-md">{asset.title}</h1>

      <div className="mt-line">
        <AssetView asset={asset} />
      </div>

      <div className="mt-line flex flex-wrap items-center gap-3">
        <Button onClick={() => copy(window.location.href)}>
          {copied ? 'Copied' : 'Copy link'}
        </Button>
        <span aria-live="polite" className="sr-only">
          {copied ? 'Link copied to clipboard' : ''}
        </span>
      </div>

      <nav
        aria-label="Asset navigation"
        className="mt-line flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-ink pt-line"
      >
        <Link to={`/asset/${previous.id}`} className="max-w-[45%] font-mono text-body text-pen-blue underline">
          ← {previous.title}
        </Link>
        <Link to={`/asset/${next.id}`} className="max-w-[45%] text-right font-mono text-body text-pen-blue underline">
          {next.title} →
        </Link>
      </nav>
    </NotebookPage>
  )
}
