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
  /** Give the picture the wider column (like a fill row), keeping its own shape. */
  wide?: boolean
  /** The case study page this row links to. */
  to: string
}

/**
 * One open, unboxed row on the home page: just the essentials and a link to the
 * full case study. All deeper detail lives on the case study page.
 */
export default function EntryRow({ index, dates, org, title, role, status, summary, metrics, tools, image, altImage, fill, wide, to }: EntryRowProps) {
  const shownMetrics = metrics?.slice(0, 2) ?? []
  const shownTools = tools?.slice(0, 3) ?? []
  const mediaRef = useRef<HTMLAnchorElement>(null)
  const pending = useRef<{ el: HTMLElement; done: (t: TransitionEvent) => void } | null>(null)

  // Rows with a hover picture: when the picture's new shape makes the row taller (or
  // shorter), ease the row's height over the same 500ms as the picture crossfade, starting
  // at once, so the fade and the resize begin and end together.
  // Fill rows: the picture area itself is resized (the frame fills it).
  // Other rows: the frame reshapes itself in CSS, and the row's height is eased here.
  const resizeTo = (row: HTMLElement, hovering: boolean) => {
    const media = mediaRef.current
    const frame = media?.querySelector<HTMLElement>('.frame')
    const meta = row.querySelector('.entry__meta')
    const main = row.querySelector('.entry__main')
    if (!media || !frame || !meta || !main) return
    if (pending.current) pending.current.el.removeEventListener('transitionend', pending.current.done)
    pending.current = null
    if (!window.matchMedia('(hover: hover) and (min-width: 901px)').matches) return

    // Height of the text: from the date line to the bottom of the text.
    const text = main.getBoundingClientRect().bottom - meta.getBoundingClientRect().top
    const ratio = (name: string) => parseFloat(getComputedStyle(frame).getPropertyValue(name))
    const width = frame.getBoundingClientRect().width
    const shape = ratio(hovering ? '--ar-alt' : '--ar')
    const picture = shape > 0 ? width / shape : text

    let el: HTMLElement
    let start: number
    let target: number
    if (fill) {
      el = media
      start = media.getBoundingClientRect().height
      target = hovering ? Math.max(text, picture) : text
    } else {
      // The row's min-height covers its padding when it sizes as border-box.
      const cs = getComputedStyle(row)
      const box = ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth']
        .reduce((sum, k) => sum + parseFloat(cs[k as keyof CSSStyleDeclaration] as string), 0)
      const borderBox = cs.boxSizing === 'border-box'
      el = row
      start = row.getBoundingClientRect().height - (borderBox ? 0 : box)
      target = Math.max(text, picture) + (borderBox ? box : 0)
    }

    const clear = () => {
      el.style.transition = ''
      el.style.minHeight = ''
    }
    if (!hovering && Math.abs(target - start) < 1) return clear()

    el.style.transition = 'none'
    el.style.minHeight = `${start}px` // start where it is now
    void el.offsetHeight
    el.style.transition = 'min-height 500ms var(--ease)'
    el.style.minHeight = `${target}px`

    if (!hovering) {
      // Once back at rest, hand the height back to the stylesheet.
      const done = (t: TransitionEvent) => {
        if (t.target !== el || t.propertyName !== 'min-height') return
        el.removeEventListener('transitionend', done)
        pending.current = null
        clear()
      }
      pending.current = { el, done }
      el.addEventListener('transitionend', done)
    }
  }
  // Only hovering the picture itself triggers this (not the text beside it).
  const hoverPicture = (e: MouseEvent<HTMLElement>, hovering: boolean) => {
    const row = e.currentTarget.closest<HTMLElement>('.entry')
    if (row) resizeTo(row, hovering)
  }
  const grow = (e: MouseEvent<HTMLElement>) => hoverPicture(e, true)
  const shrink = (e: MouseEvent<HTMLElement>) => hoverPicture(e, false)

  return (
    <article
      className={`entry ${image ? 'entry--media' : ''} ${image && fill ? 'entry--fill' : ''} ${image && wide ? 'entry--wide' : ''}`}>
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
        <Link
          ref={mediaRef}
          to={to}
          className="entry__media"
          tabIndex={-1}
          aria-hidden="true"
          onMouseEnter={altImage ? grow : undefined}
          onMouseLeave={altImage ? shrink : undefined}
        >
          <ImageFrame image={image} altImage={altImage} fit="contain" />
        </Link>
      )}
    </article>
  )
}
