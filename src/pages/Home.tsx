import { Fragment, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ProfilePhoto from '../components/ProfilePhoto'
import ProjectCard from '../components/ProjectCard'
import ResumeButton, { useResume } from '../components/ResumeButton'
import SectionHead from '../components/SectionHead'
import { getLeadership } from '../content/about'
import { profile } from '../content/profile'
import { designProjects, industryExperience, industryMoreNote, projectsMoreNote } from '../content/projects'
import { projectYear } from '../lib/format'
import { projectPath } from '../lib/paths'
import { usePageTitle } from '../lib/usePageTitle'

export type HomeSection = 'projects' | 'experience' | 'skills' | 'contact'

const TITLES: Record<HomeSection, string> = {
  projects: 'Projects',
  experience: 'Experience',
  skills: 'Skills',
  contact: 'Contact',
}

/** The whole site's main page. `section` scrolls straight to one part (from /projects, /contact, ...). */
export default function Home({ section }: { section?: HomeSection }) {
  usePageTitle(section ? TITLES[section] : undefined)

  useEffect(() => {
    if (section) document.getElementById(section)?.scrollIntoView({ block: 'start' })
  }, [section])

  return (
    <>
      <Hero />
      <Projects />
      <Experience />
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
            <p className="hero__status label">
              <span className="dot" aria-hidden="true" /> {profile.statusLine}
            </p>
            <p className="hero__name">{profile.name}</p>
            <h1 className="hero__headline">{profile.headline}</h1>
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

function Projects() {
  return (
    <section id="projects" className="band">
      <div className="shell">
        <SectionHead num="01" title="Projects" meta={`${designProjects.length} entries`} />
        <div className="cells cells--3">
          {designProjects.map((project) => (
            <div key={project.id} className="cells__item">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
        {projectsMoreNote && <p className="morebar label">// {projectsMoreNote}</p>}
      </div>
    </section>
  )
}

function Experience() {
  const leadership = getLeadership()

  return (
    <section id="experience" className="band">
      <div className="shell">
        <SectionHead num="02" title="Experience" meta={`${industryExperience.length} industry // ${leadership.length} leadership`} />
        <div className="exp">
          <div className="exp__industry">
            <p className="subhead label">Industry</p>
            {industryExperience.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
            {industryMoreNote && <p className="morebar label">// {industryMoreNote}</p>}
          </div>

          <div className="exp__leadership">
            <p className="subhead label">Leadership</p>
            {leadership.map(({ project, points }) => (
              <article key={project.id} className="logrow">
                <div className="logrow__meta label">
                  <span>{project.org}</span>
                  <span>{projectYear(project.timeline)}</span>
                </div>
                <h3 className="logrow__role">{project.role.trim()}</h3>
                <ul className="ticks">
                  {points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
                <Link to={projectPath(project)} className="label-link">
                  View specification -&gt;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="band">
      <div className="shell">
        <SectionHead num="03" title="Skills" meta={`${profile.skills.length} groups`} />
        {profile.bio.map((paragraph, i) => (
          <p key={i} className="lede">
            {paragraph}
          </p>
        ))}
        <div className="cells cells--skills">
          {profile.skills.map((group) => (
            <div key={group.group} className="cells__item skill">
              <p className="label">{group.group}</p>
              <ul className="tags">
                {group.items.map((item, i) => (
                  <li key={`${item}-${i}`} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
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
    <section id="contact" className="band">
      <div className="shell">
        <SectionHead num="04" title="Contact" meta="Open to internship, co-op & research" />
        <p className="lede">
          I'm happy to discuss engineering projects, internships, or anything on this site. Email is the best way to reach me.
        </p>
        <div className="cells cells--contact">
          {rows.map((row) => {
            const inner = (
              <>
                <span className="label">{row.label}</span>
                <span className="contact__value">
                  {withBreakPoints(row.value)}
                  {row.external && ' ↗'}
                </span>
              </>
            )
            return row.href ? (
              <a
                key={row.label}
                href={row.href}
                className="cells__item contact__cell is-link"
                download={row.download}
                {...(row.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {inner}
              </a>
            ) : (
              <div key={row.label} className="cells__item contact__cell">
                {inner}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
