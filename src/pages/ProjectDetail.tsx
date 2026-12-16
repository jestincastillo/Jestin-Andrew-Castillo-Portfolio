import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Gallery from '../components/Gallery'
import ImageFrame from '../components/ImageFrame'
import MetricsStrip from '../components/MetricsStrip'
import VideoClip from '../components/VideoClip'
import { about } from '../content/about'
import { designProjects, getProject, industryExperience, leadershipPages } from '../content/projects'
import { PHASES, projectCategory, projectYear, sectionPhase } from '../lib/format'
import { projectPath, slugify } from '../lib/paths'
import { usePageTitle } from '../lib/usePageTitle'
import type { Project, ProjectSection } from '../types'
import NotFound from './NotFound'

// One dossier template renders every project. Each project's sections are
// grouped into four parts (objective, design, validation, outcomes) using their
// titles; content still lives in src/content/projects/.

export default function ProjectDetail() {
  const { id } = useParams()
  const project = getProject(id)
  usePageTitle(project?.title ?? 'Page not found')

  if (!project) return <NotFound />
  // key resets the page state when jumping between projects.
  return <Dossier key={project.id} project={project} />
}

function Dossier({ project }: { project: Project }) {
  const isIndustry = project.category === 'industry'
  const isLeadership = project.category === 'leadership'
  const group = isIndustry ? industryExperience : isLeadership ? leadershipPages : designProjects
  const index = group.findIndex((p) => p.id === project.id)
  const prev = group.length > 1 ? group[(index - 1 + group.length) % group.length] : null
  const next = group.length > 1 ? group[(index + 1) % group.length] : null

  const highlights = project.highlights?.filter((h) => h.trim() !== '') ?? []
  // 'sections' layout: each top-level section is its own part, shown without repeating its title.
  const bySection = project.layout === 'sections'

  const phases = useMemo<{ id: string; title: string; sections: ProjectSection[] }[]>(
    () =>
      bySection
        ? project.sections.map((section) => ({ id: slugify(section.title), title: section.title, sections: [section] }))
        : // Group sections into the four dossier parts.
          PHASES.map((phase) => ({
            ...phase,
            // Software/industry work isn't mechanical, so its design part gets a neutral name.
            title: isIndustry && phase.id === 'design' ? 'System Architecture & Design' : phase.title,
            sections: project.sections.filter((s) => sectionPhase(s) === phase.id),
          })).filter((phase) => phase.sections.length > 0 || (phase.id === 'outcomes' && highlights.length > 0)),
    [project, highlights.length, isIndustry, bySection],
  )
  const roleTitle = isLeadership ? 'Leadership Overview' : 'Role & Responsibilities'
  // Leadership bullets from src/content/about.ts, if this project has a leadership entry.
  const responsibilities = about.leadership.find((entry) => entry.projectId === project.id)?.points ?? []
  const hasRole = responsibilities.length > 0

  const phaseIds = useMemo(
    () => [...(hasRole ? ['phase-role'] : []), ...phases.map((p) => `phase-${p.id}`)],
    [phases, hasRole],
  )
  const active = useActivePhase(phaseIds)

  const tools = project.tools && project.tools.length > 0 ? project.tools : null
  const specRows: [string, string | undefined][] = [
    ['Role', project.role.trim()],
    ['Timeline', project.timeline],
    ['Team', project.team],
    ['Materials / Mfg', project.materials?.join(' · ')],
    ['Tools', tools?.join(' · ')],
    ['Focus', project.tags.join(' · ')],
    // A leadership role's timeline ("... – Present") already says whether it's ongoing.
    ['Status', isLeadership ? project.status : (project.status ?? 'Complete')],
  ]

  return (
    <article className="band dossier">
      <div className="shell">
        <div className="dossier__crumbs label">
          <Link to={isIndustry ? '/experience' : isLeadership ? '/experience' : '/projects'} className="label-link">
            &larr; {isIndustry ? 'All experience' : isLeadership ? 'Back to experience' : 'All projects'}
          </Link>
          <span>{projectCategory(project)}</span>
          <span>{projectYear(project.timeline)}</span>
          {project.status && <span className="status">{project.status}</span>}
        </div>

        <header className="dossier__head">
          <p className="label">{project.org}</p>
          <h1 className="dossier__title">{project.title}</h1>
          <p className="dossier__summary">{project.summary}</p>
        </header>

        <MetricsStrip metrics={project.metrics} large />

        {project.cover && (
          <div className="dossier__cover">
            <ImageFrame image={project.cover} fit="contain" eager />
          </div>
        )}

        <div className="dossier__body">
          <aside className="spec" aria-label="Specification">
            <p className="spec__title label">Specification</p>
            <dl className="spec__table">
              {specRows
                .filter(([, value]) => value)
                .map(([label, value]) => (
                  <div key={label} className="spec__row">
                    <dt className="label">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
            </dl>

            <p className="spec__title label">Contents</p>
            <ol className="spec__toc">
              {hasRole && (
                <li>
                  <button
                    type="button"
                    className={active === 'phase-role' ? 'is-active' : ''}
                    onClick={() => document.getElementById('phase-role')?.scrollIntoView({ block: 'start' })}
                  >
                    {roleTitle}
                  </button>
                </li>
              )}
              {phases.map((phase) => (
                <li key={phase.id}>
                  <button
                    type="button"
                    className={active === `phase-${phase.id}` ? 'is-active' : ''}
                    onClick={() => document.getElementById(`phase-${phase.id}`)?.scrollIntoView({ block: 'start' })}
                  >
                    {phase.title}
                  </button>
                </li>
              ))}
            </ol>

            {project.links && project.links.length > 0 && (
              <div className="spec__links">
                {project.links.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="label-link">
                    {link.label} ↗
                  </a>
                ))}
              </div>
            )}
          </aside>

          <div className="dossier__main">
            {hasRole && (
              <section id="phase-role" className="phase">
                <h2 className="phase__head">{roleTitle}</h2>
                <div className="dsec">
                  <h3 className="dsec__title">{project.role.trim()}</h3>
                  <ul className="ticks">
                    {responsibilities.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {phases.map((phase) => (
              <section key={phase.id} id={`phase-${phase.id}`} className="phase">
                <h2 className="phase__head">{phase.title}</h2>

                {phase.id === 'outcomes' && highlights.length > 0 && (
                  <ul className="ticks ticks--outcomes">
                    {highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                )}

                {phase.sections.map((section, j) => (
                  <Section key={`${section.title}-${j}`} section={section} bare={bySection} />
                ))}
              </section>
            ))}
          </div>
        </div>

        {prev && next && (
          <nav className="pager" aria-label="More projects">
            <Link to={projectPath(prev)} className="pager__cell">
              <span className="label">&larr; Previous</span>
              <span className="pager__name">{prev.title}</span>
            </Link>
            <Link to={projectPath(next)} className="pager__cell pager__cell--next">
              <span className="label">Next &rarr;</span>
              <span className="pager__name">{next.title}</span>
            </Link>
          </nav>
        )}
      </div>
    </article>
  )
}

/**
 * One section. `bare` skips its title (used when the part heading above already
 * shows it); its subsections then render as full-size blocks.
 */
function Section({ section, sub = false, bare = false }: { section: ProjectSection; sub?: boolean; bare?: boolean }) {
  // Skip blank paragraphs like '' so they don't leave an empty gap.
  const paragraphs = section.paragraphs?.filter((p) => p.trim() !== '') ?? []
  const Heading = sub ? 'h4' : 'h3'

  return (
    <div className={sub ? 'dsub' : 'dsec'}>
      {!bare && (
        <Heading className="dsec__title">
          {section.title}
          {section.status && <span className="status">{section.status}</span>}
        </Heading>
      )}
      {paragraphs.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
      {section.bullets && section.bullets.length > 0 && (
        <ul className="ticks">
          {section.bullets.map((bullet, i) => (
            <li key={i}>{bullet}</li>
          ))}
        </ul>
      )}
      {section.video && <VideoClip video={section.video} />}
      {section.images && section.images.length > 0 && (
        <Gallery images={section.images} columns={section.columns} centered={section.centered} />
      )}
      {section.subsections?.map((subsection, k) => (
        <Section key={`${subsection.title}-${k}`} section={subsection} sub={!bare} />
      ))}
    </div>
  )
}

/** Tracks which dossier part is near the top of the screen, for the Contents highlight. */
function useActivePhase(ids: string[]) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-80px 0px -60% 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  return active
}
