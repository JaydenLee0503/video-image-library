/**
 * Deterministic rotation for taped-on elements. Derived from the asset id so a
 * card sits at the same angle on every render — re-shuffling on re-render is
 * the fastest way to make the effect look like a bug.
 *
 * Capped at ±2.2°: a 3° tilt on a 320px card pushes ~9px past its own box and
 * clips against its neighbours in the grid.
 */
export function rotationFromId(id: string, maxDeg = 2.2): number {
  let hash = 0
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) | 0
  }
  const steps = 9
  const bucket = Math.abs(hash) % steps
  const ratio = bucket / (steps - 1) // 0 → 1
  return Number((ratio * 2 * maxDeg - maxDeg).toFixed(2))
}

/** 2_412_544 → "2.4 MB". Binary units, one decimal above KB. */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  const units = ['KB', 'MB', 'GB']
  let value = bytes / 1024
  let unit = 0
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit += 1
  }
  return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${units[unit]}`
}

/** 92 → "1:32". Seconds only; nothing here runs to an hour. */
export function formatDuration(totalSeconds: number): string {
  const safe = Number.isFinite(totalSeconds) && totalSeconds > 0 ? Math.floor(totalSeconds) : 0
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

/** ISO string → "28 Jul 2026". */
export function formatDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return 'Unknown'
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

/** 1234 → "1,234". */
export function formatCount(value: number): string {
  return value.toLocaleString('en-GB')
}

/** Deterministic pick from a list, keyed by asset id. Same id, same choice. */
export function pickFromId<T>(id: string, options: readonly T[]): T {
  let hash = 0
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 17 + id.charCodeAt(i)) | 0
  }
  return options[Math.abs(hash) % options.length]
}
