import { useEffect, useRef, useState } from 'react'
import { NotebookPage } from '../components/layout/NotebookPage'
import { DropZone } from '../components/upload/DropZone'
import { ProgressBar } from '../components/upload/ProgressBar'
import { UploadForm } from '../components/upload/UploadForm'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { EmptyState } from '../components/ui/EmptyState'
import { formatBytes } from '../lib/format'
import type { UploadValues } from '../lib/uploadValidation'
import { useDocumentTitle } from '../lib/useDocumentTitle'

interface PendingFile {
  id: string
  name: string
  size: number
  kind: 'image' | 'video'
  progress: number
}

const TICK_MS = 140
const STEP = 9

export function Upload() {
  useDocumentTitle('Upload')
  const [files, setFiles] = useState<PendingFile[]>([])
  const [queued, setQueued] = useState<{ values: UploadValues; tags: string[] } | null>(null)
  const counter = useRef(0)

  const pending = files.some((file) => file.progress < 100)

  // Fake progress. Nothing is transferred — this is the shape the real upload
  // will report into, not a simulation of one.
  useEffect(() => {
    if (!pending) return
    const timer = window.setInterval(() => {
      setFiles((current) =>
        current.map((file) =>
          file.progress >= 100 ? file : { ...file, progress: Math.min(100, file.progress + STEP) },
        ),
      )
    }, TICK_MS)
    return () => window.clearInterval(timer)
  }, [pending])

  const addFiles = (incoming: File[]) => {
    setFiles((current) => [
      ...current,
      ...incoming.map((file) => {
        counter.current += 1
        return {
          id: `${counter.current}-${file.name}`,
          name: file.name,
          size: file.size,
          kind: file.type.startsWith('video/') ? ('video' as const) : ('image' as const),
          progress: 0,
        }
      }),
    ])
  }

  const removeFile = (id: string) => setFiles((current) => current.filter((file) => file.id !== id))

  const reset = () => {
    setFiles([])
    setQueued(null)
  }

  if (queued) {
    return (
      <NotebookPage marginNote="nothing sent">
        <h1 className="m-0 font-display text-display-md">QUEUED</h1>

        {/* Rubber stamp: the one place a 4px red border beats a 2px ink one. */}
        <p className="mt-line inline-block -rotate-6 border-4 border-riso-red px-4 py-2 font-display text-display-md text-riso-red">
          QUEUED
        </p>

        <dl className="m-0 mt-line max-w-[60ch] font-mono text-body">
          <div className="flex gap-3 border-b-2 border-dashed border-rule py-2">
            <dt className="m-0 w-24 text-ink/70">Title</dt>
            <dd className="m-0 font-semibold">{queued.values.title}</dd>
          </div>
          <div className="flex gap-3 border-b-2 border-dashed border-rule py-2">
            <dt className="m-0 w-24 text-ink/70">Tags</dt>
            <dd className="m-0 font-semibold">{queued.tags.join(', ')}</dd>
          </div>
          <div className="flex gap-3 py-2">
            <dt className="m-0 w-24 text-ink/70">Files</dt>
            <dd className="m-0 font-semibold">{files.length}</dd>
          </div>
        </dl>

        <p className="m-0 mt-line max-w-[60ch] border-2 border-ink bg-highlight p-3 font-mono text-body">
          Nothing was uploaded. There is no backend wired up yet — this screen
          collects and validates the details so the form is ready when there is
          one. Reload and it's gone.
        </p>

        <div className="mt-line">
          <Button variant="primary" onClick={reset}>
            Queue something else
          </Button>
        </div>
      </NotebookPage>
    )
  }

  return (
    <NotebookPage marginNote="drag files here">
      <h1 className="m-0 font-display text-display-md">UPLOAD</h1>
      <p className="m-0 mt-line max-w-[60ch] font-mono text-body">
        Add images or clips, describe them, and queue them up. The interface is
        finished; the pipeline behind it is not, so nothing you drop here leaves
        your machine or persists.
      </p>

      <div className="mt-line">
        <DropZone onFiles={addFiles} />
      </div>

      <section aria-labelledby="queue-heading" className="mt-line">
        <h2 id="queue-heading" className="m-0 font-display text-display-sm">
          QUEUE
        </h2>

        {files.length === 0 ? (
          <EmptyState title="tray's empty">
            <p className="m-0">
              Dropped files show up here with their size and a progress bar.
            </p>
          </EmptyState>
        ) : (
          <ul role="list" className="m-0 mt-line flex list-none flex-col gap-3 p-0">
            {files.map((file) => (
              <li
                key={file.id}
                className="flex flex-wrap items-center gap-3 border-2 border-ink bg-paper p-3 shadow-hard-sm"
              >
                <Badge tone={file.kind === 'video' ? 'red' : 'mint'}>
                  {file.kind === 'video' ? 'VIDEO' : 'IMAGE'}
                </Badge>
                <span className="min-w-0 flex-1 truncate font-mono text-body-sm">{file.name}</span>
                <span className="font-mono text-body-xs text-ink/70">{formatBytes(file.size)}</span>
                <ProgressBar value={file.progress} label={`Upload progress for ${file.name}`} />
                <Button size="sm" onClick={() => removeFile(file.id)}>
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="details-heading" className="mt-line">
        <h2 id="details-heading" className="m-0 mb-line font-display text-display-sm">
          DETAILS
        </h2>
        <UploadForm
          fileCount={files.length}
          disabled={pending}
          onSubmit={(values, tags) => setQueued({ values, tags })}
        />
        {pending ? (
          <p className="m-0 mt-3 rotate-1 font-hand text-hand text-pen-blue">
            wait for the bars to fill
          </p>
        ) : null}
      </section>
    </NotebookPage>
  )
}
