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
  /** The case study page this row links to. */
  to: string
  /** Button text. Defaults to "View case study ->". */
  cta?: string
  /** Shows the link as a solid button instead of a text link, for rows that must stand out. */
  featured?: boolean
}

/**
 * One open, unboxed row on the home page: just the essentials and a link to the
 * full case study. All deeper detail lives on the case study page.
 */
export default function EntryRow({ index, dates, org, title, role, status, summary, metrics, tools, image, altImage, to, cta, featured }: EntryRowProps) {
  const shownMetrics = metrics?.slice(0, 2) ?? []
  const shownTools = tools?.slice(0, 3) ?? []

  return (
    <article className={`entry ${image ? 'entry--media' : ''}`}>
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
          <Link to={to} className={featured ? 'btn btn--primary entry__cta' : 'label-link entry__cta'}>
            {cta ?? 'View case study ->'}
          </Link>
        </div>
      </div>

      {image && (
        <Link to={to} className="entry__media" tabIndex={-1} aria-hidden="true">
          <ImageFrame image={image} altImage={altImage} fit="contain" />
        </Link>
      )}
    </article>
  )
}
