import { useState } from 'react'
import { Sticker } from '../ui/Sticker'
import { TagChip } from './TagChip'
import { SearchField } from './SearchField'
import { SortSelect } from './SortSelect'
import { Button } from '../ui/Button'
import { rotationFromId } from '../../lib/format'
import type { KindFilter, SortOrder } from '../../lib/assets'

const KINDS: { value: KindFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'image', label: 'Images' },
  { value: 'video', label: 'Videos' },
]

interface FilterBarProps {
  kind: KindFilter
  onKindChange: (kind: KindFilter) => void
  tags: string[]
  activeTags: string[]
  onTagToggle: (tag: string) => void
  search: string
  onSearchChange: (value: string) => void
  sort: SortOrder
  onSortChange: (sort: SortOrder) => void
  onClear: () => void
  filtersActive: boolean
}

const TAG_PREVIEW_COUNT = 12

export function FilterBar({
  kind,
  onKindChange,
  tags,
  activeTags,
  onTagToggle,
  search,
  onSearchChange,
  sort,
  onSortChange,
  onClear,
  filtersActive,
}: FilterBarProps) {
  const [showAllTags, setShowAllTags] = useState(false)

  // Selected tags stay visible even when they sit outside the preview slice —
  // a filter you cannot see is a filter you cannot switch off.
  const visibleTags = showAllTags
    ? tags
    : [...new Set([...activeTags, ...tags.slice(0, TAG_PREVIEW_COUNT)])]

  return (
    <section aria-label="Filter the library" className="border-b-2 border-dashed border-ink pb-line">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-line">
        {/* Tab strip. Scrolls sideways rather than wrapping on narrow screens. */}
        <div
          role="group"
          aria-label="Asset kind"
          className="-mx-1 flex max-w-full shrink-0 gap-3 overflow-x-auto px-1 py-2"
        >
          {KINDS.map(({ value, label }) => (
            <Sticker
              key={value}
              rotate={rotationFromId(label)}
              pressed={kind === value}
              onClick={() => onKindChange(value)}
              className="shrink-0"
            >
              {label}
            </Sticker>
          ))}
        </div>

        <SearchField value={search} onChange={onSearchChange} />
        <SortSelect value={sort} onChange={onSortChange} />
      </div>

      <div className="mt-line flex flex-wrap items-center gap-3">
        <h2 className="m-0 mr-2 font-display text-display-xs">TAGS</h2>
        <ul role="list" className="m-0 flex list-none flex-wrap gap-2 p-0">
          {visibleTags.map((tag) => (
            <li key={tag}>
              <TagChip
                tag={tag}
                selected={activeTags.includes(tag)}
                onClick={() => onTagToggle(tag)}
              />
            </li>
          ))}
        </ul>
        {tags.length > TAG_PREVIEW_COUNT ? (
          <Button variant="quiet" size="sm" onClick={() => setShowAllTags((open) => !open)}>
            {showAllTags ? 'Fewer tags' : `All ${tags.length} tags`}
          </Button>
        ) : null}
        {filtersActive ? (
          <Button variant="quiet" size="sm" onClick={onClear}>
            Clear filters
          </Button>
        ) : null}
      </div>
    </section>
  )
}
