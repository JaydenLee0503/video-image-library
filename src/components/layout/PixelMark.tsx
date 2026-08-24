/** Hand-drawn pixel glyph for the wordmark. No icon library — this is chrome. */
export function PixelMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="28"
      height="28"
      shapeRendering="crispEdges"
      role="img"
      aria-label="Retro Stack"
      className={className}
    >
      <rect x="0" y="0" width="16" height="16" fill="var(--color-ink)" />
      <rect x="2" y="2" width="12" height="12" fill="var(--color-paper)" />
      <rect x="3" y="3" width="2" height="2" fill="var(--color-mint)" />
      <rect x="6" y="4" width="2" height="8" fill="var(--color-riso-red)" />
      <rect x="8" y="5" width="2" height="6" fill="var(--color-riso-red)" />
      <rect x="10" y="7" width="2" height="2" fill="var(--color-riso-red)" />
    </svg>
  )
}
