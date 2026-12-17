import { useRef, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import type { ProjectImage, ProjectMetric } from '../types'
import ImageFrame from './ImageFrame'

interface EntryRowProps {
  /** e.g. "PRJ // 01" */
  index?: string
  dates: string
  org: string
  title: string
  role?: string
  status?: string
  /** 1–2 sentences. */
  summary: string
  /** At most two are shown. */
  metrics?: ProjectMetric[]
  /** At most three are shown, as plain mono text. */
  tools?: string[]
  image?: ProjectImage
  /** Optional second view that crossfades in when hovering the image. */
  altImage?: ProjectImage
  /** Stretch the picture to the full height of the row instead of keeping its own shape. */
  fill?: boolean
  /** The case study page this row links to. */
  to: string
}

/**
 * One open, unboxed row on the home page: just the essentials and a link to the
 * full case study. All deeper detail lives on the case study page.
 */
export default function EntryRow({ index, dates, org, title, role, status, summary, metrics, tools, image, altImage, fill, to }: EntryRowProps) {
  const shownMetrics = metrics?.slice(0, 2) ?? []
  const shownTools = tools?.slice(0, 3) ?? []
  const mediaRef = useRef<HTMLAnchorElement>(null)
  const pending = useRef<((t: TransitionEvent) => void) | null>(null)

  // Full-height (fill) rows: on hover the picture area eases to the hover picture's own
  // shape, and on mouse-out it eases back to the height of the text. Both run on the
  // same 500ms timing as the picture crossfade, so the fade and the resize stay in step.
  const resizeTo = (row: HTMLElement, hovering: boolean) => {
    const media = mediaRef.current
    const frame = media?.querySelector<HTMLElement>('.frame')
    const meta = row.querySelector('.entry__meta')
    const main = row.querySelector('.entry__main')
    if (!media || !frame || !meta || !main) return
    if (pending.current) media.removeEventListener('transitionend', pending.current)
    pending.current = null
    if (!window.matchMedia('(hover: hover) and (min-width: 901px)').matches) return

    // Resting height: the picture area spans from the date line to the bottom of the text.
    const rest = main.getBoundingClientRect().bottom - meta.getBoundingClientRect().top
    const altRatio = parseFloat(getComputedStyle(frame).getPropertyValue('--ar-alt'))
    const hovered = altRatio > 0 ? media.getBoundingClientRect().width / altRatio : rest
    const target = hovering ? Math.max(rest, hovered) : rest

    media.style.transition = 'none'
    media.style.minHeight = `${media.getBoundingClientRect().height}px` // start where it is now
    void media.offsetHeight
    media.style.transition = 'min-height 500ms var(--ease)'
    media.style.minHeight = `${target}px`

    if (!hovering) {
      // Once back at rest, hand the height back to the stylesheet.
      const done = (t: TransitionEvent) => {
        if (t.target !== media || t.propertyName !== 'min-height') return
        media.removeEventListener('transitionend', done)
        pending.current = null
        media.style.transition = ''
        media.style.minHeight = ''
      }
      pending.current = done
      media.addEventListener('transitionend', done)
    }
  }
  const grow = (e: MouseEvent<HTMLElement>) => resizeTo(e.currentTarget, true)
  const shrink = (e: MouseEvent<HTMLElement>) => resizeTo(e.currentTarget, false)

  return (
    <article
      className={`entry ${image ? 'entry--media' : ''} ${image && fill ? 'entry--fill' : ''}`}
      onMouseLeave={image && fill && altImage ? shrink : undefined}
      onMouseEnter={image && fill && altImage ? grow : undefined}
    >
      <div className="entry__meta label">
        {index && <span className="entry__index">{index}</span>}
        <span>{dates}</span>
      </div>

      <div className="entry__main">
        <p className="entry__org label">
          {org}
          {status && <span className="status">{status}</span>}
        </p>
        <h3 className="entry__title">
          <Link to={to}>{title}</Link>
        </h3>
        {role && <p className="entry__role">{role}</p>}
        <p className="entry__summary">{summary}</p>

        {shownMetrics.length > 0 && (
          <dl className="entry__metrics">
            {shownMetrics.map((m) => (
              <div key={m.label}>
                <dt className="label">{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="entry__foot">
          {shownTools.length > 0 && <span className="label">{shownTools.join(' / ')}</span>}
          <Link to={to} className="label-link entry__cta">
            View case study -&gt;
          </Link>
        </div>
      </div>

      {image && (
        <Link ref={mediaRef} to={to} className="entry__media" tabIndex={-1} aria-hidden="true">
          <ImageFrame image={image} altImage={altImage} fit="contain" />
        </Link>
      )}
    </article>
  )
}
