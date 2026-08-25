import { useId } from 'react'
import type { SortOrder } from '../../lib/assets'

interface SortSelectProps {
  value: SortOrder
  onChange: (value: SortOrder) => void
}

/** Native select on purpose — keyboard and screen reader behaviour for free. */
export function SortSelect({ value, onChange }: SortSelectProps) {
  const selectId = useId()

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={selectId} className="font-display text-display-xs">
        SORT
      </label>
      <select
        id={selectId}
        value={value}
        onChange={(event) => onChange(event.target.value as SortOrder)}
        className="press cursor-pointer border-2 border-ink bg-paper-2 px-3 py-2 font-mono text-body-sm shadow-hard-sm"
      >
        <option value="newest">Newest first</option>
        <option value="downloads">Most downloaded</option>
      </select>
    </div>
  )
}
