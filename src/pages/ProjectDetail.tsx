import { Fragment, useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Gallery from '../components/Gallery'
import ImageFrame from '../components/ImageFrame'
import Lightbox from '../components/Lightbox'
import MetricsStrip from '../components/MetricsStrip'
import DrawnHead from '../components/DrawnHead'
import TypedTitle from '../components/TypedTitle'
import PageBackground from '../components/PageBackground'
import VideoClip from '../components/VideoClip'
import { about } from '../content/about'
import { designProjects, getProject, industryExperience, leadershipPages } from '../content/projects'
import { PHASES, projectCategory, projectYear, sectionPhase } from '../lib/format'
import { projectPath, publicUrl, slugify } from '../lib/paths'
import { usePageTitle } from '../lib/usePageTitle'
import type { Project, ProjectSection, ProjectEmbed } from '../types'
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

  const phases = useMemo<
    { id: string; title: string; sections: ProjectSection[]; pinned?: boolean; group?: string; groupLabel?: string; bare?: boolean }[]
  >(
    () =>
      bySection
        ? project.sections.map((section) => ({
            // The group is part of the id, so two seasons can each have e.g. a "Pedal Box" part.
            id: slugify(`${section.group ?? ''} ${section.title}`),
            title: section.title,
            sections: [section],
            pinned: section.pinned,
            group: section.group,
            groupLabel: section.groupLabel,
          }))
        : // Group sections into the four dossier parts.
          PHASES.flatMap((phase) => [
            {
              ...phase,
              // Software/industry work isn't mechanical, so its design part gets a neutral name.
              title:
                project.partTitles?.[phase.id] ??
                (isIndustry && phase.id === 'design' ? 'System Architecture & Design' : phase.title),
              sections: project.sections.filter((s) => sectionPhase(s) === phase.id && !s.ownPart),
            },
            // Sections marked ownPart follow their phase under their own large heading.
            ...project.sections
              .filter((s) => sectionPhase(s) === phase.id && s.ownPart)
              .map((s) => ({ id: slugify(s.title), title: s.title, sections: [s], bare: true })),
          ]).filter((phase) => phase.sections.length > 0 || (phase.id === 'outcomes' && highlights.length > 0)),
    [project, highlights.length, isIndustry, bySection],
  )
  const roleTitle = isLeadership ? 'Leadership Overview' : 'Role & Responsibilities'
  // Leadership bullets from src/content/about.ts, if this project has a leadership entry.
  const responsibilities = about.leadership.find((entry) => entry.projectId === project.id)?.points ?? []
  const hasRole = responsibilities.length > 0

  // Pinned parts come first, then the Role / Leadership Overview, then the rest.
  const pinnedPhases = phases.filter((p) => p.pinned)
  const restPhases = phases.filter((p) => !p.pinned)

  const phaseIds = useMemo(
    () => [
      ...phases.filter((p) => p.pinned).map((p) => `phase-${p.id}`),
      ...(hasRole ? ['phase-role'] : []),
      ...phases.filter((p) => !p.pinned).map((p) => `phase-${p.id}`),
    ],
    [phases, hasRole],
  )
  const titleOf = (phaseId: string) =>
    phaseId === 'phase-role' ? roleTitle : phases.find((p) => `phase-${p.id}` === phaseId)?.title
  const active = useActivePhase(phaseIds)
  // The cover image at the top opens full-screen (with zoom) like every other picture.
  const [coverOpen, setCoverOpen] = useState(false)

  // The first part of each group gets the group's large heading above it.
  const groupStarts = new Set(
    phases.filter((p, i) => p.group && p.group !== phases[i - 1]?.group).map((p) => p.id),
  )

  function renderPhase(phase: (typeof phases)[number]) {
    return (
      <Fragment key={phase.id}>
        {groupStarts.has(phase.id) && (
          <header id={`group-${slugify(phase.group!)}`} className="phase-group">
            {phase.groupLabel && <p className="phase-group__label label">{phase.groupLabel}</p>}
            <DrawnHead className="phase-group__head">{phase.group}</DrawnHead>
          </header>
        )}
        {renderPhaseBody(phase)}
      </Fragment>
    )
  }

  function renderPhaseBody(phase: (typeof phases)[number]) {
    return (
      <section key={phase.id} id={`phase-${phase.id}`} className="phase">
        <DrawnHead className="phase__head">{phase.title}</DrawnHead>

        {phase.id === 'outcomes' && highlights.length > 0 && (
          <ul className="ticks ticks--outcomes">
            {highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        )}

        {phase.sections.map((section, j) => (
          <Section key={`${section.title}-${j}`} section={section} bare={bySection || phase.bare} />
        ))}
      </section>
    )
  }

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
      {project.pageBackground && <PageBackground
          image={project.pageBackground}
          fit={project.pageBackgroundFit}
          blur={project.pageBackgroundBlur}
          topFade={project.pageBackgroundTopFade}
        />}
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
          <TypedTitle className="dossier__title" title={project.title} />
          <p className="dossier__summary">{project.summary}</p>
        </header>

        <MetricsStrip metrics={project.metrics} large />

        {project.cover && (
          <div className="dossier__cover">
            <ImageFrame
              image={project.cover}
              fit="contain"
              eager
              openLabel={project.coverLink ? project.coverLink.text : undefined}
              onOpen={project.coverLink ? () => scrollToSection(project.coverLink!.section) : () => setCoverOpen(true)}
            />
            {project.coverLink && (
              <button type="button" className="cover-invite" onClick={() => scrollToSection(project.coverLink!.section)}>
                {project.coverLink.text} <span aria-hidden="true">&darr;</span>
              </button>
            )}
          </div>
        )}
        {project.cover && coverOpen && (
          <Lightbox images={[project.cover]} index={0} onClose={() => setCoverOpen(false)} onChange={() => {}} />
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
              {phaseIds.map((phaseId) => {
                const phase = phases.find((p) => `phase-${p.id}` === phaseId)
                return (
                <Fragment key={phaseId}>
                {phase && groupStarts.has(phase.id) && <li className="spec__toc-group label">{phase.group}</li>}
                <li className={phase?.group ? 'is-grouped' : ''}>
                  <button
                    type="button"
                    className={active === phaseId ? 'is-active' : ''}
                    onClick={() => document.getElementById(phaseId)?.scrollIntoView({ block: 'start' })}
                  >
                    {titleOf(phaseId)}
                  </button>
                </li>
                </Fragment>
                )
              })}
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
            {pinnedPhases.map(renderPhase)}

            {hasRole && (
              <section id="phase-role" className="phase">
                <DrawnHead className="phase__head">{roleTitle}</DrawnHead>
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

            {restPhases.map(renderPhase)}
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
  const linked = section.link ? getProject(section.link.projectId) : undefined

  return (
    <div className={sub ? 'dsub' : 'dsec'} id={section.embed ? slugify(section.title) : undefined}>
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
      {section.embed && <Embed embed={section.embed} />}
      {section.video && <VideoClip video={section.video} />}
      {section.videos && section.videos.length > 0 && (
        <div className="clips">
          {section.videos.map((clip) => (
            <VideoClip key={clip.src} video={clip} />
          ))}
        </div>
      )}
      {section.images && section.images.length > 0 && (
        <Gallery images={section.images} columns={section.columns} centered={section.centered} size={section.imageSize} />
      )}
      {section.imageRows?.map((row, k) => (
        <Gallery key={k} images={row.images} columns={row.columns} centered={section.centered} size={section.imageSize} tall={row.tall} />
      ))}
      {section.sideBySide ? (
        <div className="dsub-cols">
          {section.subsections?.map((subsection, k) => (
            <Section key={`${subsection.title}-${k}`} section={subsection} sub />
          ))}
        </div>
      ) : (
        section.subsections?.map((subsection, k) => (
          <Section key={`${subsection.title}-${k}`} section={subsection} sub={!bare} />
        ))
      )}
      {linked && section.link && (
        <p className="dsec__link">
          <Link to={projectPath(linked)} className="label-link case-btn">
            {section.link.label} -&gt;
          </Link>
        </p>
      )}
    </div>
  )
}

/** Scrolls smoothly to the section with this title (its id is the slugified title). */
function scrollToSection(title: string) {
  // A section with its own part scrolls to the part's heading, so the heading's reveal plays too.
  const id = slugify(title)
  ;(document.getElementById(`phase-${id}`) ?? document.getElementById(id))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/** A small web app shown in the page, loaded only when it scrolls near the screen. */
function Embed({ embed }: { embed: ProjectEmbed }) {
  const src = publicUrl(embed.src)
  return (
    <figure className="embed">
      <div className="embed__frame">
        <iframe src={src} title={embed.title} loading="lazy" allow="clipboard-write; fullscreen" />
      </div>
      {(embed.note || embed.openLabel) && (
        <figcaption className="embed__note">
          {embed.note}
          {embed.openLabel && (
            <a className="label-link case-btn" href={src} target="_blank" rel="noreferrer">
              {embed.openLabel} -&gt;
            </a>
          )}
        </figcaption>
      )}
    </figure>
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
