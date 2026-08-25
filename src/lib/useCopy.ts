import { useCallback, useEffect, useRef, useState } from 'react'

/** Copy to clipboard with a 2s confirmation, cleaned up on unmount. */
export function useCopy(resetMs = 2000): { copied: boolean; copy: (text: string) => void } {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const copy = useCallback(
    (text: string) => {
      void navigator.clipboard
        .writeText(text)
        .then(() => {
          setCopied(true)
          window.clearTimeout(timerRef.current)
          timerRef.current = window.setTimeout(() => setCopied(false), resetMs)
        })
        // Clipboard access can be refused (insecure origin, denied permission).
        // Staying silent is better than a thrown error in the console.
        .catch(() => undefined)
    },
    [resetMs],
  )

  return { copied, copy }
}
