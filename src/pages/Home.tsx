import { Fragment, useEffect } from 'react'
import { Link } from 'react-router-dom'
import EntryRow from '../components/EntryRow'
import ProfilePhoto from '../components/ProfilePhoto'
import ResumeButton, { useResume } from '../components/ResumeButton'
import SectionHead from '../components/SectionHead'
import { getLeadership } from '../content/about'
import { profile } from '../content/profile'
import { designProjects, industryExperience, industryMoreNote, projectsMoreNote } from '../content/projects'
import { briefSummary, firstSentences, projectYear, secondaryImage } from '../lib/format'
import { projectPath } from '../lib/paths'
import { usePageTitle } from '../lib/usePageTitle'
import type { Project } from '../types'

export type HomeSection = 'projects' | 'experience' | 'skills' | 'contact'

const TITLES: Record<HomeSection, string> = {
  projects: 'Projects',
  experience: 'Experience',
  skills: 'Skills',
  contact: 'Contact',
}

// The home page stays high-level: each project or role gets a short summary and
// a link. Full details (all bullets, CAD/FEA notes, media) live on its case study page.

/** The whole site's main page. `section` scrolls straight to one part (from /projects, /contact, ...). */
export default function Home({ section }: { section?: HomeSection }) {
  usePageTitle(section ? TITLES[section] : undefined)

  useEffect(() => {
    if (section) document.getElementById(section)?.scrollIntoView({ block: 'start' })
  }, [section])

  return (
    <>
      <Hero />
      <Experience />
      <Leadership />
      <Projects />
      <Skills />
      <Contact />
    </>
  )
}

function Hero() {
  return (
    <section className="band hero">
      <div className="shell">
        <div className="hero__grid">
          <div className="hero__main">
            <p className="hero__status label">{profile.statusLine}</p>
            <h1 className="hero__name">{profile.name}</h1>
            <p className="hero__headline">{profile.headline}</p>
            <p className="hero__summary">{profile.intro}</p>
            <p className="hero__meta label">{profile.title}</p>
            <div className="hero__actions">
              <Link to="/projects" className="btn btn--primary">
                View projects -&gt;
              </Link>
              <Link to="/contact" className="btn btn--line">
                Contact
              </Link>
              <ResumeButton />
            </div>
          </div>
          <ProfilePhoto />
        </div>

        <dl className="specstrip">
          {profile.quickSpecs.map((spec) => (
            <div key={spec.label} className="specstrip__cell">
              <dt className="label">{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** A project as a home page row. */
function ProjectRow({ project }: { project: Project }) {
  return (
    <EntryRow
      dates={projectYear(project.timeline)}
      org={project.org}
      title={project.title}
      role={project.role.trim()}
      status={project.status}
      summary={briefSummary(project)}
      metrics={project.metrics}
      tools={project.tools && project.tools.length > 0 ? project.tools : project.tags}
      image={project.cover}
      altImage={secondaryImage(project)}
      to={projectPath(project)}
    />
  )
}

function Projects() {
  return (
    <section id="projects" className="band section">
      <div className="shell">
        <SectionHead title="Projects" meta={`${designProjects.length} projects`} />
        <div className="entries">
          {designProjects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </div>
        {projectsMoreNote && <p className="morenote label">{projectsMoreNote}</p>}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="band section">
      <div className="shell">
        <SectionHead title="Experience" />
        <div className="entries">
          {industryExperience.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </div>
        {industryMoreNote && <p className="morenote label">{industryMoreNote}</p>}
      </div>
    </section>
  )
}

function Leadership() {
  const leadership = getLeadership()

  return (
    <section id="leadership" className="band section">
      <div className="shell">
        <SectionHead title="Leadership" />
        <div className="entries">
          {/* Dedicated leadership pages (e.g. Longhorn Baja Racing) come first, as full rows with a button. */}
          {leadership
            .filter(({ project }) => project.category === 'leadership')
            .map(({ project }) => (
              <EntryRow
                key={project.id}
                dates={projectYear(project.timeline)}
                org={project.org}
                title={project.title}
                role={project.role.trim()}
                summary={briefSummary(project)}
                metrics={project.metrics}
                image={project.cover}
                altImage={secondaryImage(project)}
                to={projectPath(project)}
                cta={project.cta}
                featured
              />
            ))}
          {leadership.filter(({ project }) => project.category !== 'leadership').map(({ project, points }) => (
            <EntryRow
              key={project.id}
              dates={projectYear(project.timeline)}
              org={project.org}
              title={project.role.trim()}
              summary={firstSentences(points[0] ?? project.summary)}
              to={projectPath(project)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="band section">
      <div className="shell">
        <SectionHead title="Skills" />
        {profile.bio.map((paragraph, i) => (
          <p key={i} className="lede">
            {paragraph}
          </p>
        ))}
        <dl className="rows">
          {profile.skills.map((group) => (
            <div key={group.group} className="rows__row">
              <dt className="label">{group.group}</dt>
              <dd>{group.items.join('  ·  ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

const prettyUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

/** Lets a long email or link wrap before the "@" or after a "/" instead of mid-word. */
function withBreakPoints(value: string) {
  return value.split(/([@/])/).map((part, i) => (
    <Fragment key={i}>
      {part === '@' && <wbr />}
      {part}
      {part === '/' && <wbr />}
    </Fragment>
  ))
}

function Contact() {
  const resume = useResume()

  const rows: { label: string; value: string; href?: string; external?: boolean; download?: string }[] = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    ...(profile.phone ? [{ label: 'Phone', value: profile.phone, href: `tel:+${profile.phone.replace(/\D/g, '')}` }] : []),
    { label: 'LinkedIn', value: prettyUrl(profile.linkedin), href: profile.linkedin, external: true },
    ...(resume.available ? [{ label: 'Resume', value: 'Download [PDF]', href: resume.url, download: resume.fileName }] : []),
    { label: 'GitHub', value: prettyUrl(profile.github), href: profile.github, external: true },
    { label: 'Location', value: profile.location },
  ]

  return (
    <section id="contact" className="band section">
      <div className="shell">
        <SectionHead title="Contact" meta="Open to internship, co-op & research" />
        <p className="lede">
          I'm happy to discuss engineering projects, internships, or anything on this site. Email is the best way to reach me.
        </p>
        <dl className="rows">
          {rows.map((row) => (
            <div key={row.label} className="rows__row">
              <dt className="label">{row.label}</dt>
              <dd>
                {row.href ? (
                  <a
                    href={row.href}
                    className="rows__link"
                    download={row.download}
                    {...(row.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    {withBreakPoints(row.value)}
                    {row.external && ' ↗'}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
