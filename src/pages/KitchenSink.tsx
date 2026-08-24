import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { NotebookPage } from '../components/layout/NotebookPage'
import { Button } from '../components/ui/Button'
import { buttonClasses } from '../components/ui/buttonClasses'
import { Badge } from '../components/ui/Badge'
import { Sticker } from '../components/ui/Sticker'
import { Tape } from '../components/ui/Tape'
import { Modal } from '../components/ui/Modal'
import { TagChip } from '../components/gallery/TagChip'
import { rotationFromId } from '../lib/format'

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="mt-line pt-line first:mt-0 first:pt-0">
      <h2 className="m-0 font-display text-display-sm text-riso-red">{title}</h2>
      {note ? <p className="m-0 mt-2 max-w-[64ch] font-mono text-body-sm">{note}</p> : null}
      <div className="mt-line flex flex-wrap items-center gap-4">{children}</div>
    </section>
  )
}

const DEMO_TAGS = ['neon', 'portrait', 'loop', 'brutalist', 'macro']
const KIND_TABS = ['All', 'Images', 'Videos']

export function KitchenSink() {
  const [modalOpen, setModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('All')
  const [selectedTags, setSelectedTags] = useState<string[]>(['loop'])
  const [arrowLog, setArrowLog] = useState('use ← and → inside the dialog')

  const toggleTag = (tag: string) =>
    setSelectedTags((current) =>
      current.includes(tag) ? current.filter((t) => t !== tag) : [...current, tag],
    )

  return (
    <NotebookPage marginNote="check the edges">
      <h1 className="m-0 font-display text-display-md">KITCHEN SINK</h1>
      <p className="m-0 mt-line max-w-[64ch] font-mono text-body">
        Every primitive in one place, so the material rules can be checked
        against each other: 2px ink borders, hard offset shadows, radius at 0 or
        14px, and a 2px depress on press. Tab through it — every control takes a
        dashed blue focus ring.
      </p>

      <Section
        title="BUTTONS"
        note="Primary carries actions that change something. Quiet has no shadow, so it has nothing to depress into and stays flat."
      >
        <Button variant="primary">Download image</Button>
        <Button variant="secondary">Copy link</Button>
        <Button variant="quiet">Clear filters</Button>
        <Button variant="primary" size="sm">Small</Button>
        <Button variant="secondary" size="sm">Small</Button>
        <Button variant="primary" disabled>Disabled</Button>
        <Link to="/" className={buttonClasses({ variant: 'secondary' })}>
          Link as button
        </Link>
      </Section>

      <Section title="BADGES" note="Hard-edged chips for durations, kinds and counts. Radius stays at 0.">
        <Badge tone="ink">0:12</Badge>
        <Badge tone="mint">IMAGE</Badge>
        <Badge tone="red">VIDEO</Badge>
        <Badge tone="highlight">NEW</Badge>
        <Badge tone="paper">4.2 MB</Badge>
      </Section>

      <Section
        title="STICKERS"
        note="Static labels, or toggles when given a handler — this is how the gallery filter tabs are built. Tilt is deterministic per label."
      >
        {KIND_TABS.map((tab) => (
          <Sticker
            key={tab}
            rotate={rotationFromId(tab)}
            pressed={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </Sticker>
        ))}
        <Sticker tone="red" rotate={-2}>STATIC</Sticker>
        <Sticker tone="blue" rotate={1.5}>STATIC</Sticker>
      </Section>

      <Section title="TAG CHIPS" note="Toggles in the filter bar, links everywhere else.">
        {DEMO_TAGS.map((tag) => (
          <TagChip
            key={tag}
            tag={tag}
            selected={selectedTags.includes(tag)}
            onClick={() => toggleTag(tag)}
          />
        ))}
        <TagChip tag="as-a-link" to="/" />
      </Section>

      <Section
        title="TAPE"
        note="Decorative overlay with torn ends — the one thing that skips the ink border, because tape sits on the paper rather than being pinned to it."
      >
        <div className="relative border-2 border-ink bg-paper p-line shadow-hard">
          <Tape corner="tl" tone="red" />
          <Tape corner="br" tone="mint" />
          <p className="m-0 font-mono text-body-sm">Taped at two corners</p>
        </div>
        <div
          className="relative border-2 border-ink bg-paper p-line shadow-hard"
          style={{ transform: `rotate(${rotationFromId('sample-card')}deg)` }}
        >
          <Tape corner="top" tone="highlight" />
          <p className="m-0 font-mono text-body-sm">
            Rotated {rotationFromId('sample-card')}° from its id
          </p>
        </div>
      </Section>

      <Section
        title="MODAL"
        note="Escape closes, Tab cycles inside the panel, arrows fire prev/next, focus returns to the trigger."
      >
        <Button variant="primary" onClick={() => setModalOpen(true)}>
          Open dialog
        </Button>
      </Section>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="DIALOG"
        onPrev={() => setArrowLog('← previous')}
        onNext={() => setArrowLog('→ next')}
      >
        <p className="m-0 font-mono text-body">
          Focus is trapped here. Tab past the last control and it wraps to the
          first.
        </p>
        <p className="m-0 mt-line -rotate-1 font-hand text-hand-lg text-pen-blue">{arrowLog}</p>
        <div className="mt-line flex flex-wrap gap-4">
          <Button variant="primary">First control</Button>
          <Button variant="secondary">Second control</Button>
          <Button variant="quiet" onClick={() => setModalOpen(false)}>Dismiss</Button>
        </div>
      </Modal>
    </NotebookPage>
  )
}
