import { useRef } from 'react'
import { Link } from 'react-router-dom'
import type { Asset } from '../../types/asset'
import { Badge } from '../ui/Badge'
import { Tape } from '../ui/Tape'
import type { TapeCorner, TapeTone } from '../ui/Tape'
import { TagChip } from './TagChip'
import { formatDuration, pickFromId, rotationFromId } from '../../lib/format'
import { useCanHover } from '../../lib/useCanHover'

const CORNERS: readonly TapeCorner[] = ['tl', 'tr', 'top']
const TONES: readonly TapeTone[] = ['red', 'mint', 'highlight', 'blue']

interface AssetCardProps {
  asset: Asset
  onOpen: (asset: Asset) => void
}

export function AssetCard({ asset, onOpen }: AssetCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canHover = useCanHover()

  const startPreview = () => {
    const video = videoRef.current
    if (!video || !canHover) return
    // The source is attached on first intent, so 9 videos don't each open a
    // connection on page load.
    if (!video.getAttribute('src')) video.setAttribute('src', asset.src)
    // play() rejects when the pointer leaves before playback starts. Swallow it
    // — an interrupted preview is not an error worth logging.
    void video.play().catch(() => undefined)
  }

  const stopPreview = () => {
    const video = videoRef.current
    if (!video) return
    video.pause()
    video.currentTime = 0
  }

  return (
    <article
      data-card
      className="lift relative border-2 border-ink bg-paper p-3 shadow-hard"
      style={{ rotate: `${rotationFromId(asset.id)}deg` }}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
    >
      <Tape corner={pickFromId(asset.id, CORNERS)} tone={pickFromId(asset.id, TONES)} />

      <button
        type="button"
        onClick={() => onOpen(asset)}
        onFocus={startPreview}
        onBlur={stopPreview}
        className="block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
        aria-label={`Open preview of ${asset.title}`}
      >
        <div
          className="relative overflow-hidden border-2 border-ink bg-paper-3"
          // Space is reserved from the stored dimensions, so nothing shifts
          // when the image arrives.
          style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
        >
          {asset.kind === 'image' ? (
            <img
              src={asset.thumbnail}
              alt={asset.description}
              loading="lazy"
              decoding="async"
              width={asset.width}
              height={asset.height}
              className="h-full w-full object-cover"
            />
          ) : (
            <video
              ref={videoRef}
              poster={asset.thumbnail}
              muted
              playsInline
              loop
              preload="none"
              aria-label={asset.description}
              className="h-full w-full object-cover"
            />
          )}

          <span className="absolute bottom-2 left-2 flex gap-2">
            <Badge tone={asset.kind === 'video' ? 'red' : 'mint'}>
              {asset.kind === 'video' ? 'VIDEO' : 'IMAGE'}
            </Badge>
            {asset.durationSec ? <Badge tone="ink">{formatDuration(asset.durationSec)}</Badge> : null}
          </span>
        </div>
      </button>

      <h3 className="m-0 mt-3 font-mono text-body font-semibold">
        <Link to={`/asset/${asset.id}`} className="text-ink no-underline hover:underline">
          {asset.title}
        </Link>
      </h3>

      <ul role="list" className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
        {asset.tags.map((tag) => (
          <li key={tag}>
            <TagChip tag={tag} to={`/?tag=${encodeURIComponent(tag)}`} />
          </li>
        ))}
      </ul>
    </article>
  )
}
