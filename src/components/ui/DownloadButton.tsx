import { buttonClasses } from './buttonClasses'
import type { Asset } from '../../types/asset'

function filenameFor(asset: Asset): string {
  const slug = asset.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `${asset.id}-${slug}.${asset.kind === 'video' ? 'mp4' : 'jpg'}`
}

/**
 * The `download` attribute only forces a save when the file is same-origin (or
 * served with permissive CORS). These placeholders are third-party URLs, so the
 * browser ignores it and opens the asset in a new tab instead — which is why
 * this also carries target/rel. Serve the library from your own origin and the
 * same markup starts saving to disk with no change here.
 */
export function DownloadButton({ asset, block }: { asset: Asset; block?: boolean }) {
  return (
    <a
      href={asset.src}
      download={filenameFor(asset)}
      target="_blank"
      rel="noreferrer"
      className={buttonClasses({ variant: 'primary', block })}
    >
      {asset.kind === 'video' ? 'Download clip' : 'Download image'}
    </a>
  )
}
