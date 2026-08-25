import { assets } from '../data/assets'
import type { Asset, AssetKind } from '../types/asset'

export type KindFilter = 'all' | AssetKind
export type SortOrder = 'newest' | 'downloads'

export interface AssetQuery {
  kind?: KindFilter
  tags?: string[]
  search?: string
  sort?: SortOrder
}

/**
 * Every screen reads the library through this module. Swapping the mock data
 * for a real API means changing these four functions and nothing else — which
 * is why they are synchronous returns over a local array today and would become
 * `fetch` calls returning the same shapes tomorrow.
 */
export function getAssets(): Asset[] {
  return assets
}

export function getAssetById(id: string): Asset | undefined {
  return assets.find((asset) => asset.id === id)
}

/** Every tag in the library, de-duplicated and alphabetical. */
export function getAllTags(): string[] {
  const seen = new Set<string>()
  for (const asset of assets) {
    for (const tag of asset.tags) seen.add(tag)
  }
  return [...seen].sort((a, b) => a.localeCompare(b))
}

function matchesSearch(asset: Asset, needle: string): boolean {
  const haystack = [asset.title, asset.description, ...asset.tags].join(' ').toLowerCase()
  return haystack.includes(needle)
}

export function filterAssets({
  kind = 'all',
  tags = [],
  search = '',
  sort = 'newest',
}: AssetQuery = {}): Asset[] {
  const needle = search.trim().toLowerCase()

  const result = getAssets().filter((asset) => {
    if (kind !== 'all' && asset.kind !== kind) return false
    // Multiple tags narrow the set: an asset must carry all of them.
    if (tags.length > 0 && !tags.every((tag) => asset.tags.includes(tag))) return false
    if (needle.length > 0 && !matchesSearch(asset, needle)) return false
    return true
  })

  return result.sort((a, b) =>
    sort === 'downloads'
      ? b.downloads - a.downloads
      : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
}

/**
 * Tags ordered by how many assets carry them. The filter bar shows the busiest
 * ones first — 37 chips in a flat alphabetical wall is not a filter, it is a
 * second navigation problem.
 */
export function getTagsByFrequency(): { tag: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const asset of assets) {
    for (const tag of asset.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
}
