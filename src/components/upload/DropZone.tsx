import { useRef, useState } from 'react'
import type { DragEvent } from 'react'
import { Tape } from '../ui/Tape'

interface DropZoneProps {
  onFiles: (files: File[]) => void
}

const ACCEPTED = 'image/*,video/*'

function acceptable(file: File): boolean {
  return file.type.startsWith('image/') || file.type.startsWith('video/')
}

/** A paper tray taped to the page. Drop files on it, or click to browse. */
export function DropZone({ onFiles }: DropZoneProps) {
  const [dragging, setDragging] = useState(false)
  // Drag events fire on children too; counting enter/leave stops the flicker.
  const depth = useRef(0)

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    depth.current = 0
    setDragging(false)
    const files = Array.from(event.dataTransfer.files).filter(acceptable)
    if (files.length > 0) onFiles(files)
  }

  return (
    <label
      onDragEnter={(event) => {
        event.preventDefault()
        depth.current += 1
        setDragging(true)
      }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={() => {
        depth.current -= 1
        if (depth.current <= 0) setDragging(false)
      }}
      onDrop={handleDrop}
      className={`relative flex cursor-pointer flex-col items-center gap-3 border-2 border-dashed p-line text-center shadow-hard focus-within:outline focus-within:outline-[3px] focus-within:outline-dashed focus-within:outline-offset-2 focus-within:outline-pen-blue ${
        dragging ? 'border-riso-red bg-highlight' : 'border-ink bg-paper'
      }`}
    >
      <Tape corner="tl" tone="mint" />
      <Tape corner="tr" tone="mint" />

      <span className="font-display text-display-sm">
        {dragging ? 'LET GO' : 'DROP FILES HERE'}
      </span>
      <span className="-rotate-2 font-hand text-hand-lg text-pen-blue">
        or click anywhere in the tray to browse
      </span>
      <span className="font-mono text-body-sm">Images and video. Nothing leaves your machine.</span>

      <input
        type="file"
        multiple
        accept={ACCEPTED}
        className="sr-only"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []).filter(acceptable)
          if (files.length > 0) onFiles(files)
          // Reset so picking the same file twice still fires a change.
          event.target.value = ''
        }}
      />
    </label>
  )
}
