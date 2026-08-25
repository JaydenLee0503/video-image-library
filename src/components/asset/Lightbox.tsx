import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { AssetView } from './AssetView'
import type { Asset } from '../../types/asset'

interface LightboxProps {
  asset: Asset | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  position?: { index: number; total: number }
}

/** Quick look from the grid. Arrow keys walk the filtered set; Escape closes. */
export function Lightbox({ asset, onClose, onPrev, onNext, position }: LightboxProps) {
  return (
    <Modal
      open={asset !== null}
      onClose={onClose}
      title={asset?.title ?? ''}
      onPrev={onPrev}
      onNext={onNext}
    >
      {asset ? (
        <div className="flex flex-col gap-line">
          <AssetView asset={asset} compact />

          <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink pt-line">
            <div className="flex gap-3">
              <Button onClick={onPrev} aria-label="Previous asset">← Prev</Button>
              <Button onClick={onNext} aria-label="Next asset">Next →</Button>
            </div>
            {position ? (
              <p className="m-0 font-mono text-body-sm">
                {position.index} of {position.total}
              </p>
            ) : null}
            <p className="m-0 -rotate-2 font-hand text-hand text-pen-blue">
              arrow keys work too
            </p>
          </div>
        </div>
      ) : null}
    </Modal>
  )
}
