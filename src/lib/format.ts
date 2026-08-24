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
