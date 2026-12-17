import { useEffect, useRef, type MouseEvent } from 'react'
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
  // The picture area's latest height, kept up to date so that on mouse-out we still
  // know how tall it was while hovered (by then the browser has already reset it).
  const lastHeight = useRef(0)

  useEffect(() => {
    const media = mediaRef.current
    if (!fill || !media) return
    const observer = new ResizeObserver(([entry]) => {
      lastHeight.current = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height
    })
    observer.observe(media)
    return () => observer.disconnect()
  }, [fill])

  // For full-height (fill) rows, the hover picture's own height pushes the row taller,
  // which CSS animates. On mouse-out the row would snap back, so hold it at its hovered
  // height and ease it down to normal: the reverse of the grow animation.
  const retract = (e: MouseEvent<HTMLElement>) => {
    const media = mediaRef.current
    const meta = e.currentTarget.querySelector('.entry__meta')
    const main = e.currentTarget.querySelector('.entry__main')
    if (!media || !meta || !main) return
    // Resting height: the picture area spans from the date line to the bottom of the text.
    const rest = main.getBoundingClientRect().bottom - meta.getBoundingClientRect().top
    if (lastHeight.current <= rest + 1) return // the hover picture didn't make the row taller
    media.style.transition = 'none'
    media.style.minHeight = `${lastHeight.current}px`
    void media.offsetHeight // apply the held height before animating away from it
    media.style.transition = 'min-height 500ms var(--ease)' // same timing as the crossfade
    media.style.minHeight = `${rest}px`
    const done = (t: TransitionEvent) => {
      if (t.target !== media || t.propertyName !== 'min-height') return
      media.removeEventListener('transitionend', done)
      clearRetract()
    }
    media.addEventListener('transitionend', done)
  }
  const clearRetract = () => {
    const media = mediaRef.current
    if (!media) return
    media.style.transition = ''
    media.style.minHeight = ''
  }

  return (
    <article
      className={`entry ${image ? 'entry--media' : ''} ${image && fill ? 'entry--fill' : ''}`}
      onMouseLeave={image && fill ? retract : undefined}
      onMouseEnter={image && fill ? clearRetract : undefined}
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
