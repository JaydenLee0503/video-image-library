import { useEffect } from 'react'

const SUFFIX = 'Retro Stack'

/** Keeps the tab title in step with the route — the browser history and
 *  screen reader page announcement both read from it. */
export function useDocumentTitle(title?: string): void {
  useEffect(() => {
    document.title = title ? `${title} — ${SUFFIX}` : SUFFIX
  }, [title])
}
