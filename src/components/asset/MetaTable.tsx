import type { Asset } from '../../types/asset'
import { formatBytes, formatCount, formatDate, formatDuration } from '../../lib/format'

/** Metadata as an index card: label left, value right, dashed rule between. */
export function MetaTable({ asset }: { asset: Asset }) {
  const rows: [string, string][] = [
    ['Kind', asset.kind === 'video' ? 'Video (MP4)' : 'Image (JPEG)'],
    ['Dimensions', `${formatCount(asset.width)} × ${formatCount(asset.height)} px`],
    ...(asset.durationSec ? ([['Duration', formatDuration(asset.durationSec)]] as [string, string][]) : []),
    ['File size', formatBytes(asset.fileSizeBytes)],
    ['Added', formatDate(asset.createdAt)],
    ['Downloads', formatCount(asset.downloads)],
    ['Asset ID', asset.id],
  ]

  return (
    <div className="border-2 border-ink bg-paper shadow-hard">
      <h3 className="m-0 border-b-2 border-ink bg-highlight px-3 py-2 font-display text-display-xs">
        DETAILS
      </h3>
      <dl className="m-0 p-3">
        {rows.map(([label, value], index) => (
          <div
            key={label}
            className={`flex items-baseline justify-between gap-4 py-2 ${
              index > 0 ? 'border-t-2 border-dashed border-rule' : ''
            }`}
          >
            <dt className="m-0 font-mono text-body-sm text-ink/70">{label}</dt>
            <dd className="m-0 text-right font-mono text-body-sm font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
