const SEGMENTS = 20

interface ProgressBarProps {
  /** 0–100. */
  value: number
  label: string
}

/** Chunky segmented bar — pixel blocks filling left to right, no smooth fill. */
export function ProgressBar({ value, label }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value))
  const filled = Math.round((clamped / 100) * SEGMENTS)

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className="flex items-center gap-2"
    >
      <span className="flex gap-[3px] border-2 border-ink bg-paper-3 p-[3px]">
        {Array.from({ length: SEGMENTS }, (_, index) => (
          <span
            key={index}
            aria-hidden="true"
            className={`h-3 w-[6px] ${index < filled ? 'bg-riso-red' : 'bg-paper'}`}
          />
        ))}
      </span>
      <span className="font-mono text-body-xs tabular-nums">{Math.round(clamped)}%</span>
    </div>
  )
}
