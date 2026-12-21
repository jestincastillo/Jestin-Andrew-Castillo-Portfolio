import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useInView } from '../lib/useInView'
import type { ProjectImage } from '../types'
import ImageFrame from './ImageFrame'

interface CardProps {
  dates: string
  org: string
  title: string
  role?: string
  status?: string
  /** 1-2 sentences. */
  summary: string
  /** Shown above the text. */
  image?: ProjectImage
  /** A second view that crossfades in while the card is hovered. */
  altImage?: ProjectImage
  /** The case study page this card opens. */
  to: string
  /** Button text at the bottom of the card (default "See more"). */
  cta?: string
  /** Position in its row, used to stagger the entrance. */
  order?: number
}


const isRender = (image?: ProjectImage) => !!image && /\.png$/i.test(image.src)

/**
 * One home page card: picture on top, then the essentials. The whole card opens
 * the case study (the title link stretches over it).
 */
export default function Card({ dates, org, title, role, status, summary, image, altImage, to, cta = 'See more', order = 0 }: CardProps) {
  return (
    <article className="card" style={{ '--order': order } as CSSProperties}>
      {/* Photos fill the frame edge to edge (a picture's `focus` sets which part stays in view).
          CAD renders (PNG) are shown whole on a matching light grey, so nothing is cropped off. */}
      <div className={`card__media ${isRender(image) ? 'card__media--cad' : ''}`}>
        <ImageFrame image={image} altImage={altImage} fit={isRender(image) ? 'contain' : 'cover'} />
      </div>

      <div className="card__body">
        <div className="card__top label">
          <span>{dates}</span>
          {status && <span className="status">{status}</span>}
        </div>
        <p className="card__org label">{org}</p>
        <h3 className="card__title">
          <Link to={to}>{title}</Link>
        </h3>
        {role && <p className="card__role">{role}</p>}
        <p className="card__summary">{summary}</p>
        <span className="card__cta label" aria-hidden="true">
          {cta} <span className="card__arrow">-&gt;</span>
        </span>
      </div>
    </article>
  )
}

/** A dashed placeholder card that fills an empty slot in a row ("More to come…"). */
export function MoreCard({ note, span = 1, order = 0 }: { note: string; span?: number; order?: number }) {
  return (
    <div className="card card--more" aria-hidden="true" style={{ '--span': span, '--order': order } as CSSProperties}>
      <span className="label">{note}</span>
    </div>
  )
}

/**
 * A section's group of cards. The whole group starts its entrance together as soon
 * as its top comes into view (cards cascade by their `order`), so cards that wrap
 * onto a lower row on narrower screens still arrive with the rest. It plays again
 * each time the group scrolls back into view.
 */
export function Cards({ columns, children }: { columns: number; children: ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>({ repeat: true })

  return (
    <div ref={ref} className={`cards cards--${columns} ${inView ? 'is-in' : ''}`} style={{ '--cols': columns } as CSSProperties}>
      {children}
    </div>
  )
}
