import { useEffect, useState } from 'react'

/**
 * True when the device has a real hover-capable pointer and the user has not
 * asked for reduced motion. Hover-to-play video is meaningless on touch, and
 * unwanted when motion is turned down.
 */
export function useCanHover(): boolean {
  const [canHover, setCanHover] = useState(false)

  useEffect(() => {
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    const update = () => setCanHover(hover.matches && !reduced.matches)
    update()

    hover.addEventListener('change', update)
    reduced.addEventListener('change', update)
    return () => {
      hover.removeEventListener('change', update)
      reduced.removeEventListener('change', update)
    }
  }, [])

  return canHover
}
