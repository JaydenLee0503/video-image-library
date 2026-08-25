export type AssetKind = 'image' | 'video'

export interface Asset {
  id: string
  kind: AssetKind
  title: string
  description: string
  tags: string[]
  /** Full-res image or mp4. */
  src: string
  /** Grid preview, and the poster frame for videos. */
  thumbnail: string
  width: number
  height: number
  /** Video only. */
  durationSec?: number
  fileSizeBytes: number
  /** ISO 8601. */
  createdAt: string
  downloads: number
  /** The generation prompt, shown on the detail view. */
  prompt?: string
}
