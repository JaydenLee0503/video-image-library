export interface UploadValues {
  title: string
  tags: string
  description: string
}

export type UploadField = keyof UploadValues | 'files'

export type UploadErrors = Partial<Record<UploadField, string>>

export const TAG_PATTERN = /^[a-z0-9][a-z0-9-]*$/

export const LIMITS = {
  titleMin: 3,
  titleMax: 80,
  descriptionMax: 240,
  tagsMax: 8,
  tagMin: 2,
  tagMax: 24,
} as const

/** Comma separated, trimmed, de-duplicated, empties dropped. */
export function parseTags(raw: string): string[] {
  const seen = new Set<string>()
  for (const tag of raw.split(',')) {
    const clean = tag.trim().toLowerCase()
    if (clean) seen.add(clean)
  }
  return [...seen]
}

/**
 * Pure and exported on purpose: the backend isn't wired up, but this is the
 * part of the upload screen that should survive contact with a real one.
 */
export function validateUpload(values: UploadValues, fileCount: number): UploadErrors {
  const errors: UploadErrors = {}

  if (fileCount === 0) {
    errors.files = 'Add at least one file before queueing.'
  }

  const title = values.title.trim()
  if (title.length === 0) {
    errors.title = 'Give the asset a title.'
  } else if (title.length < LIMITS.titleMin) {
    errors.title = `Titles are at least ${LIMITS.titleMin} characters.`
  } else if (title.length > LIMITS.titleMax) {
    errors.title = `Titles are at most ${LIMITS.titleMax} characters.`
  }

  const tags = parseTags(values.tags)
  if (tags.length === 0) {
    errors.tags = 'Add at least one tag, comma separated.'
  } else if (tags.length > LIMITS.tagsMax) {
    errors.tags = `That is ${tags.length} tags. The limit is ${LIMITS.tagsMax}.`
  } else {
    const bad = tags.find(
      (tag) => !TAG_PATTERN.test(tag) || tag.length < LIMITS.tagMin || tag.length > LIMITS.tagMax,
    )
    if (bad) {
      errors.tags = `"${bad}" won't work. Use ${LIMITS.tagMin}–${LIMITS.tagMax} lowercase letters, numbers or hyphens.`
    }
  }

  if (values.description.trim().length > LIMITS.descriptionMax) {
    errors.description = `Descriptions are at most ${LIMITS.descriptionMax} characters.`
  }

  return errors
}
