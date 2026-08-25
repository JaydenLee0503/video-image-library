import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '../ui/Button'
import { LIMITS, parseTags, validateUpload } from '../../lib/uploadValidation'
import type { UploadField, UploadValues } from '../../lib/uploadValidation'

interface FieldProps {
  id: string
  label: string
  hint?: string
  error?: string
  children: (describedBy: string | undefined, invalid: boolean) => ReactNode
}

function Field({ id, label, hint, error, children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-display text-display-xs">
        {label}
      </label>
      {hint ? (
        <p id={hintId} className="m-0 font-mono text-body-xs text-ink/70">
          {hint}
        </p>
      ) : null}
      {children(describedBy, Boolean(error))}
      {error ? (
        <p id={errorId} className="m-0 border-2 border-ink bg-riso-red px-2 py-1 font-mono text-body-sm text-paper">
          {error}
        </p>
      ) : null}
    </div>
  )
}

const INPUT =
  'w-full border-2 border-ink bg-paper px-3 py-2 font-mono text-body text-ink placeholder:text-ink/60'

interface UploadFormProps {
  fileCount: number
  onSubmit: (values: UploadValues, tags: string[]) => void
  disabled?: boolean
}

export function UploadForm({ fileCount, onSubmit, disabled = false }: UploadFormProps) {
  const [values, setValues] = useState<UploadValues>({ title: '', tags: '', description: '' })
  const [touched, setTouched] = useState<Partial<Record<UploadField, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)

  const titleRef = useRef<HTMLInputElement>(null)
  const tagsRef = useRef<HTMLInputElement>(null)
  const descriptionRef = useRef<HTMLTextAreaElement>(null)

  const errors = validateUpload(values, fileCount)
  const visible = (field: UploadField) =>
    submitted || touched[field] ? errors[field] : undefined

  const update = (field: keyof UploadValues, value: string) =>
    setValues((current) => ({ ...current, [field]: value }))

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)

    if (Object.keys(errors).length > 0) {
      // Send focus to the first thing that needs fixing.
      if (errors.title) titleRef.current?.focus()
      else if (errors.tags) tagsRef.current?.focus()
      else if (errors.description) descriptionRef.current?.focus()
      return
    }

    onSubmit(values, parseTags(values.tags))
  }

  const parsedTags = parseTags(values.tags)

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-line">
      <Field id="upload-title" label="TITLE" error={visible('title')}>
        {(describedBy, invalid) => (
          <input
            ref={titleRef}
            id="upload-title"
            className={INPUT}
            value={values.title}
            maxLength={LIMITS.titleMax + 20}
            placeholder="Dusk over the container yard"
            aria-describedby={describedBy}
            aria-invalid={invalid}
            onChange={(event) => update('title', event.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, title: true }))}
          />
        )}
      </Field>

      <Field
        id="upload-tags"
        label="TAGS"
        hint={`Comma separated, lowercase. Up to ${LIMITS.tagsMax}.`}
        error={visible('tags')}
      >
        {(describedBy, invalid) => (
          <input
            ref={tagsRef}
            id="upload-tags"
            className={INPUT}
            value={values.tags}
            placeholder="dusk, industrial, wide"
            aria-describedby={describedBy}
            aria-invalid={invalid}
            onChange={(event) => update('tags', event.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, tags: true }))}
          />
        )}
      </Field>

      {parsedTags.length > 0 ? (
        <p className="m-0 -rotate-1 font-hand text-hand text-pen-blue">
          {parsedTags.length} tag{parsedTags.length === 1 ? '' : 's'}: {parsedTags.join(' · ')}
        </p>
      ) : null}

      <Field
        id="upload-description"
        label="DESCRIPTION"
        hint={`Optional. ${values.description.trim().length}/${LIMITS.descriptionMax} characters.`}
        error={visible('description')}
      >
        {(describedBy, invalid) => (
          <textarea
            ref={descriptionRef}
            id="upload-description"
            rows={4}
            className={INPUT}
            value={values.description}
            placeholder="What is in the shot, and how it was lit."
            aria-describedby={describedBy}
            aria-invalid={invalid}
            onChange={(event) => update('description', event.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, description: true }))}
          />
        )}
      </Field>

      {submitted && errors.files ? (
        <p className="m-0 border-2 border-ink bg-riso-red px-2 py-1 font-mono text-body-sm text-paper">
          {errors.files}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" variant="primary" disabled={disabled}>
          Queue for upload
        </Button>
        <p className="m-0 font-mono text-body-sm">
          {fileCount} file{fileCount === 1 ? '' : 's'} ready
        </p>
      </div>
    </form>
  )
}
