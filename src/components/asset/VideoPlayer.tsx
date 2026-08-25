import { useEffect, useRef, useState } from 'react'
import type { Asset } from '../../types/asset'
import { formatDuration } from '../../lib/format'

/**
 * Custom controls. The browser's default chrome is switched off because it
 * drops a rounded grey pill into the middle of the design and cannot be styled.
 * Everything here is a real button or a real range input, so keyboard and
 * screen reader behaviour comes for free.
 */
export function VideoPlayer({ asset }: { asset: Asset }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(asset.durationSec ?? 0)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onTime = () => setCurrent(video.currentTime)
    const onLoaded = () => setDuration(Number.isFinite(video.duration) ? video.duration : 0)
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onEnded = () => setPlaying(false)

    video.addEventListener('timeupdate', onTime)
    video.addEventListener('loadedmetadata', onLoaded)
    video.addEventListener('play', onPlay)
    video.addEventListener('pause', onPause)
    video.addEventListener('ended', onEnded)

    return () => {
      video.removeEventListener('timeupdate', onTime)
      video.removeEventListener('loadedmetadata', onLoaded)
      video.removeEventListener('play', onPlay)
      video.removeEventListener('pause', onPause)
      video.removeEventListener('ended', onEnded)
    }
  }, [asset.id])

  const toggle = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) void video.play().catch(() => undefined)
    else video.pause()
  }

  const seek = (seconds: number) => {
    const video = videoRef.current
    if (!video) return
    video.currentTime = seconds
    setCurrent(seconds)
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
  }

  return (
    <figure className="m-0">
      <div className="relative border-2 border-ink bg-ink">
        <video
          ref={videoRef}
          src={asset.src}
          poster={asset.thumbnail}
          playsInline
          preload="metadata"
          onClick={toggle}
          aria-label={asset.title}
          className="block max-h-[70vh] w-full cursor-pointer bg-ink object-contain"
          style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 border-x-2 border-b-2 border-ink bg-paper-2 px-3 py-3">
        <button
          type="button"
          onClick={toggle}
          className="press border-2 border-ink bg-riso-red px-3 py-2 font-display text-display-xs text-paper on-dark"
        >
          {playing ? 'Pause' : 'Play'}
        </button>

        <span className="font-mono text-body-sm tabular-nums">
          {formatDuration(current)} / {formatDuration(duration)}
        </span>

        <input
          type="range"
          className="scrub min-w-[140px] flex-1"
          min={0}
          max={duration || 0}
          step={0.1}
          value={Math.min(current, duration || 0)}
          onChange={(event) => seek(Number(event.target.value))}
          aria-label="Seek"
        />

        <button
          type="button"
          onClick={toggleMute}
          aria-pressed={muted}
          className="press border-2 border-ink bg-paper px-3 py-2 font-display text-display-xs"
        >
          {muted ? 'Unmute' : 'Mute'}
        </button>
      </div>
    </figure>
  )
}
