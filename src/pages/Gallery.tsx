import { useCallback, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { NotebookPage } from '../components/layout/NotebookPage'
import { FilterBar } from '../components/gallery/FilterBar'
import { AssetGrid } from '../components/gallery/AssetGrid'
import { EmptyState } from '../components/ui/EmptyState'
import { Button } from '../components/ui/Button'
import { Lightbox } from '../components/asset/Lightbox'
import { filterAssets, getTagsByFrequency } from '../lib/assets'
import type { KindFilter, SortOrder } from '../lib/assets'
import { formatCount } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import type { Asset } from '../types/asset'

function parseKind(raw: string | null): KindFilter {
  return raw === 'image' || raw === 'video' ? raw : 'all'
}

function parseTags(raw: string | null): string[] {
  return (raw ?? '')
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)
}

export function Gallery() {
  useDocumentTitle('Gallery')
  const [searchParams, setSearchParams] = useSearchParams()
  const [openId, setOpenId] = useState<string | null>(null)

  // Filter state lives in the URL so any view can be pasted to someone else.
  const kind = parseKind(searchParams.get('kind'))
  const tags = parseTags(searchParams.get('tag'))
  const search = searchParams.get('q') ?? ''
  const sort: SortOrder = searchParams.get('sort') === 'downloads' ? 'downloads' : 'newest'

  const setParam = useCallback(
    (key: string, value: string | null, replace = false) => {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current)
          if (value === null || value === '') next.delete(key)
          else next.set(key, value)
          return next
        },
        { replace },
      )
    },
    [setSearchParams],
  )

  const allTags = useMemo(() => getTagsByFrequency().map(({ tag }) => tag), [])
  const results = useMemo(
    () => filterAssets({ kind, tags, search, sort }),
    [kind, tags, search, sort],
  )

  const filtersActive = kind !== 'all' || tags.length > 0 || search.length > 0
  const clearFilters = () => setSearchParams(new URLSearchParams())

  const toggleTag = (tag: string) => {
    const next = tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag]
    setParam('tag', next.join(','))
  }

  const openIndex = results.findIndex((asset) => asset.id === openId)
  const openAsset: Asset | null = openIndex >= 0 ? results[openIndex] : null
  const step = (delta: number) => {
    if (results.length === 0 || openIndex < 0) return
    const next = (openIndex + delta + results.length) % results.length
    setOpenId(results[next].id)
  }

  return (
    <NotebookPage marginNote={`${formatCount(results.length)} clippings`}>
      <h1 className="m-0 font-display text-display-md">GALLERY</h1>
      <p className="m-0 mt-line max-w-[60ch] font-mono text-body">
        Everything generated so far. Filter by kind, search titles, descriptions
        and tags, then take what you need.
      </p>

      <div className="mt-line">
        <FilterBar
          kind={kind}
          onKindChange={(next) => setParam('kind', next === 'all' ? null : next)}
          tags={allTags}
          activeTags={tags}
          onTagToggle={toggleTag}
          search={search}
          onSearchChange={(value) => setParam('q', value, true)}
          sort={sort}
          onSortChange={(next) => setParam('sort', next === 'newest' ? null : next)}
          onClear={clearFilters}
          filtersActive={filtersActive}
        />
      </div>

      <p aria-live="polite" className="m-0 mt-line font-mono text-body-sm">
        {formatCount(results.length)} {results.length === 1 ? 'asset' : 'assets'}
        {filtersActive ? ' match these filters' : ' in the library'}
      </p>

      {results.length === 0 ? (
        <EmptyState
          title="nothing pinned here yet"
          action={
            <Button variant="primary" onClick={clearFilters}>
              Clear filters
            </Button>
          }
        >
          <p className="m-0">
            No asset matches that combination. Drop a tag or widen the search and
            the grid fills back up.
          </p>
        </EmptyState>
      ) : (
        <AssetGrid assets={results} onOpen={(asset) => setOpenId(asset.id)} />
      )}

      <Lightbox
        asset={openAsset}
        onClose={() => setOpenId(null)}
        onPrev={() => step(-1)}
        onNext={() => step(1)}
        position={openIndex >= 0 ? { index: openIndex + 1, total: results.length } : undefined}
      />
    </NotebookPage>
  )
}
