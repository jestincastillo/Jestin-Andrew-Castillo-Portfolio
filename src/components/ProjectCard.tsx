import { Link } from 'react-router-dom'
import { projectCategory, projectIndex, projectYear } from '../lib/format'
import { projectPath } from '../lib/paths'
import type { Project } from '../types'
import ImageFrame from './ImageFrame'
import MetricsStrip from './MetricsStrip'

/** A platform-spec style card: index bar, image, summary, metrics, tool tags. */
export default function ProjectCard({ project }: { project: Project }) {
  const tags = project.tools && project.tools.length > 0 ? project.tools : project.tags

  return (
    <Link to={projectPath(project)} className="pcard">
      <div className="pcard__bar label">
        <span className="pcard__index">{projectIndex(project)}</span>
        <span className="pcard__cat">{projectCategory(project)}</span>
        <span>{projectYear(project.timeline)}</span>
      </div>

      <ImageFrame image={project.cover} fit="contain" className="pcard__media" />

      <div className="pcard__body">
        <div className="pcard__org label">
          {project.org}
          {project.status && <span className="status">{project.status}</span>}
        </div>
        <h3 className="pcard__title">{project.title}</h3>
        <p className="pcard__summary">{project.summary}</p>
      </div>

      <MetricsStrip metrics={project.metrics} />

      <div className="pcard__foot">
        <ul className="tags" aria-label="Tools">
          {tags.map((tag, i) => (
            <li key={`${tag}-${i}`} className="tag">
              {tag}
            </li>
          ))}
        </ul>
        <span className="pcard__cta label">View specification -&gt;</span>
      </div>
    </Link>
  )
}
