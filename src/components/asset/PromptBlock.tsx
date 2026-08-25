import { Button } from '../ui/Button'
import { useCopy } from '../../lib/useCopy'

export function PromptBlock({ prompt }: { prompt: string }) {
  const { copied, copy } = useCopy()

  return (
    <section aria-labelledby="prompt-heading" className="border-2 border-ink bg-paper shadow-hard">
      <div className="flex items-center justify-between gap-3 border-b-2 border-ink bg-paper-3 px-3 py-2">
        <h3 id="prompt-heading" className="m-0 font-display text-display-xs">
          PROMPT
        </h3>
        <Button size="sm" onClick={() => copy(prompt)}>
          {copied ? 'Copied' : 'Copy prompt'}
        </Button>
      </div>
      <pre className="m-0 overflow-x-auto whitespace-pre-wrap break-words p-3 font-mono text-body-sm">
        {prompt}
      </pre>
      {/* Confirmation is announced as well as shown — the label change alone is
          invisible to anyone not looking at the button. */}
      <span aria-live="polite" className="sr-only">
        {copied ? 'Prompt copied to clipboard' : ''}
      </span>
    </section>
  )
}
