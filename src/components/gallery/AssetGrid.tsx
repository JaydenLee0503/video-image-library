import { useEffect, useRef } from 'react'
import type { Asset } from '../../types/asset'
import { AssetCard } from './AssetCard'

const ROW_UNIT = 8
const ROW_GAP = 26
const STAGGER_LIMIT = 12
const STAGGER_STEP = 40

/**
 * Ragged grid built from row spans rather than CSS columns.
 *
 * CSS columns fill top-to-bottom per column, which scrambles reading order —
 * with "newest first" the second newest asset lands halfway down column one.
 * A sort control you cannot read in order is a broken control, so cards are
 * measured and given a row span instead: same ragged look, left-to-right order
 * intact, and it composes with the cards' rotation.
 */
export function AssetGrid({ assets, onOpen }: { assets: Asset[]; onOpen: (asset: Asset) => void }) {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const resize = (card: HTMLElement) => {
      const item = card.parentElement
      if (!item) return
      // offsetHeight ignores the card's rotation, which is what we want — the
      // grid reserves the upright height and the tilt overhangs into the gap.
      item.style.gridRowEnd = `span ${Math.ceil((card.offsetHeight + ROW_GAP) / ROW_UNIT)}`
    }

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) resize(entry.target as HTMLElement)
    })

    const cards = grid.querySelectorAll<HTMLElement>('[data-card]')
    cards.forEach((card) => {
      resize(card)
      observer.observe(card)
    })

    return () => observer.disconnect()
  }, [assets])

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-1 px-2 py-3 sm:grid-cols-2 lg:grid-cols-3"
      style={{ gridAutoRows: `${ROW_UNIT}px`, columnGap: '28px' }}
    >
      {assets.map((asset, index) => (
        <div
          key={asset.id}
          className={index < STAGGER_LIMIT ? 'card-in' : undefined}
          style={{
            // Rough first guess so the layout is close before measurement lands.
            gridRowEnd: `span ${Math.ceil((360 * (asset.height / asset.width) + 130 + ROW_GAP) / ROW_UNIT)}`,
            animationDelay: index < STAGGER_LIMIT ? `${index * STAGGER_STEP}ms` : undefined,
          }}
        >
          <AssetCard asset={asset} onOpen={onOpen} />
        </div>
      ))}
    </div>
  )
}
