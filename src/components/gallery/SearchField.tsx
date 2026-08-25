import { useEffect, useId, useState } from 'react'
import { useDebounce } from '../../lib/useDebounce'

interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
}

/** Fill-in-the-blank line: a rule to write on, not a box. Debounced 200ms. */
export function SearchField({ value, onChange }: SearchFieldProps) {
  const inputId = useId()
  const [draft, setDraft] = useState(value)
  const debounced = useDebounce(draft, 200)

  // Push the settled value up; the guard stops this bouncing against the URL.
  useEffect(() => {
    if (debounced !== value) onChange(debounced)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced])

  // Pull external changes back in, e.g. when filters are cleared.
  useEffect(() => {
    setDraft(value)
  }, [value])

  return (
    <div className="flex min-w-[220px] flex-1 items-end gap-2">
      <label htmlFor={inputId} className="-rotate-2 pb-1 font-hand text-hand text-pen-blue">
        search
      </label>
      <input
        id={inputId}
        type="search"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="rusted robot, dusk, loop"
        className="min-w-0 flex-1 border-0 border-b-2 border-ink bg-transparent px-1 pb-1 font-mono text-body text-ink placeholder:text-ink/45 focus:outline-none focus-visible:outline-none focus-visible:border-b-pen-blue"
      />
      {draft ? (
        <button
          type="button"
          onClick={() => setDraft('')}
          className="press border-2 border-ink bg-paper-2 px-2 py-1 font-display text-display-xs"
        >
          Clear
        </button>
      ) : null}
    </div>
  )
}
