import { Link } from 'react-router-dom'
import type { Asset } from '../../types/asset'
import { VideoPlayer } from './VideoPlayer'
import { MetaTable } from './MetaTable'
import { PromptBlock } from './PromptBlock'
import { Badge } from '../ui/Badge'
import { Tape } from '../ui/Tape'
import { TagChip } from '../gallery/TagChip'
import { DownloadButton } from '../ui/DownloadButton'
import { buttonClasses } from '../ui/buttonClasses'
import { formatDuration } from '../../lib/format'

interface AssetViewProps {
  asset: Asset
  /** Lightbox layout: media, the essentials, and a way through to the full page. */
  compact?: boolean
}

/**
 * The shared core of the detail route and the lightbox, so the video player and
 * the metadata exist once rather than drifting apart in two places.
 */
export function AssetView({ asset, compact = false }: AssetViewProps) {
  const media =
    asset.kind === 'video' ? (
      <VideoPlayer asset={asset} />
    ) : (
      <figure className="relative m-0">
        <Tape corner="top" tone="red" />
        <img
          src={asset.src}
          alt={asset.description}
          width={asset.width}
          height={asset.height}
          loading="eager"
          decoding="async"
          className="block max-h-[70vh] w-full border-2 border-ink bg-paper-3 object-contain"
          style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
        />
      </figure>
    )

  const badges = (
    <div className="flex flex-wrap items-center gap-2">
      <Badge tone={asset.kind === 'video' ? 'red' : 'mint'}>
        {asset.kind === 'video' ? 'VIDEO' : 'IMAGE'}
      </Badge>
      {asset.durationSec ? <Badge tone="ink">{formatDuration(asset.durationSec)}</Badge> : null}
      <Badge tone="paper">
        {asset.width} × {asset.height}
      </Badge>
    </div>
  )

  if (compact) {
    return (
      <div className="flex flex-col gap-line">
        {media}
        <div className="flex flex-col gap-3">
          {badges}
          <p className="m-0 font-mono text-body">{asset.description}</p>
          <div className="flex flex-wrap items-center gap-3">
            <DownloadButton asset={asset} />
            <Link to={`/asset/${asset.id}`} className={buttonClasses({ variant: 'secondary' })}>
              Open the full page
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-line">
      {media}
      {badges}
      <p className="m-0 max-w-[64ch] font-mono text-body-lg">{asset.description}</p>

      <ul role="list" className="m-0 flex list-none flex-wrap gap-2 p-0">
        {asset.tags.map((tag) => (
          <li key={tag}>
            <TagChip tag={tag} to={`/?tag=${encodeURIComponent(tag)}`} />
          </li>
        ))}
      </ul>

      <div className="grid gap-line lg:grid-cols-2">
        <MetaTable asset={asset} />
        {asset.prompt ? (
          <PromptBlock prompt={asset.prompt} />
        ) : (
          <p className="m-0 rotate-1 font-hand text-hand text-pen-blue">
            No prompt was recorded for this one.
          </p>
        )}
      </div>
    </div>
  )
}
