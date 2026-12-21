import { Fragment, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Card, { Cards, MoreCard } from '../components/Card'
import CopyEmail from '../components/CopyEmail'
import ProfilePhoto from '../components/ProfilePhoto'
import ResumeButton, { useResume } from '../components/ResumeButton'
import SectionHead from '../components/SectionHead'
import SectionPhoto from '../components/SectionPhoto'
import SlideList, { slideOrder } from '../components/SlideList'
import { about, getLeadership } from '../content/about'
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
            <p className="hero__kicker label">{profile.statusLine}</p>
            <h1 className="hero__name">{profile.name}</h1>
            {/* Each " | " part wraps as a unit, so the degree and the school each stay together. */}
            <p className="hero__meta label">
              {profile.title.split(' | ').map((part, i, parts) => (
                <span key={part} className="hero__meta-part">
                  {part}
                  {i < parts.length - 1 && ' |'}
                </span>
              ))}
            </p>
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
      </div>
    </section>
  )
}

/** A project as a home page card. */
function ProjectCard({ project, order }: { project: Project; order: number }) {
  return (
    <Card
      dates={projectYear(project.timeline)}
      org={project.org}
      title={project.title}
      role={project.role.trim() === project.title ? undefined : project.role.trim()}
      status={project.status}
      summary={briefSummary(project)}
      image={project.cardImage ?? project.cover}
      altImage={secondaryImage(project)}
      to={projectPath(project)}
      cta={project.cardCta}
      order={order}
    />
  )
}

function Experience() {
  const background = about.experienceBackground

  return (
    <section id="experience" className={`band section ${background ? 'section--photo' : ''}`}>
      {background && <SectionPhoto image={background} />}
      <div className="shell">
        <SectionHead index={1} title="Industry Experience" />
        <Cards columns={3}>
          {industryExperience.map((project, i) => (
            <ProjectCard key={project.id} project={project} order={i} />
          ))}
          {industryMoreNote && <MoreCard note={industryMoreNote} span={Math.max(1, 3 - industryExperience.length)} order={industryExperience.length} />}
        </Cards>
      </div>
    </section>
  )
}

function Leadership() {
  const leadership = getLeadership()
  const background = about.leadershipBackground

  return (
    <section id="leadership" className={`band section ${background ? 'section--photo' : ''}`}>
      {background && <SectionPhoto image={background} />}
      <div className="shell">
        <SectionHead index={2} title="Leadership" />
        <Cards columns={3}>
          {leadership.map(({ project, points, cardSummary, cardImage, cardHoverImage }, i) =>
            project.category === 'leadership' ? (
              <ProjectCard key={project.id} project={project} order={i} />
            ) : (
              // A role without its own page (Neurotech, e-NABLE) opens its project page. Unless
              // about.ts gives the card its own pictures, the project's hover picture leads,
              // so the card doesn't repeat the one in Projects.
              <Card
                key={project.id}
                dates={projectYear(project.timeline)}
                org={project.org}
                title={project.role.trim()}
                summary={cardSummary ?? firstSentences(points[0] ?? project.summary)}
                image={cardImage ?? secondaryImage(project) ?? project.cover}
                altImage={cardImage ? cardHoverImage : project.cover}
                to={projectPath(project)}
                order={i}
              />
            ),
          )}
        </Cards>
      </div>
    </section>
  )
}

function Projects() {
  const background = about.projectsBackground

  return (
    <section id="projects" className={`band section ${background ? 'section--photo' : ''}`}>
      {background && <SectionPhoto image={background} />}
      <div className="shell">
        <SectionHead index={3} title="Projects" meta={`${designProjects.length} projects`} />
        <Cards columns={4}>
          {designProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} order={i} />
          ))}
        </Cards>
        {projectsMoreNote && <p className="morenote label">{projectsMoreNote}</p>}
      </div>
    </section>
  )
}

function Skills() {
  const background = about.skillsBackground

  return (
    <section id="skills" className={`band section ${background ? 'section--photo' : ''}`}>
      {background && <SectionPhoto image={background} />}
      <div className="shell">
        <SectionHead index={4} title="Skills" />
        {profile.bio.map((paragraph, i) => (
          <p key={i} className="lede">
            {paragraph}
          </p>
        ))}
        <SlideList className="rows">
          {profile.skills.map((group, i) => (
            <div key={group.group} className="rows__row slide-in" {...slideOrder(i)}>
              <dt className="label">{group.group}</dt>
              <dd>{group.items.join('  ·  ')}</dd>
            </div>
          ))}
        </SlideList>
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
  const background = about.contactBackground

  // Email copies to the clipboard instead of opening a mail app (copy: true).
  const rows: { label: string; value: string; href?: string; external?: boolean; download?: string; copy?: boolean }[] = [
    { label: 'Email', value: profile.email, copy: true },
    ...(profile.phone ? [{ label: 'Phone', value: profile.phone, href: `tel:+${profile.phone.replace(/\D/g, '')}` }] : []),
    { label: 'LinkedIn', value: prettyUrl(profile.linkedin), href: profile.linkedin, external: true },
    ...(resume.available ? [{ label: 'Resume', value: 'Download [PDF]', href: resume.url, download: resume.fileName }] : []),
    { label: 'GitHub', value: prettyUrl(profile.github), href: profile.github, external: true },
    { label: 'Location', value: profile.location },
  ]

  return (
    <section id="contact" className={`band section ${background ? 'section--photo' : ''}`}>
      {background && <SectionPhoto image={background} />}
      <div className="shell">
        <SectionHead index={5} title="Contact" meta="Open to internships, co-ops & research opportunities" />
        <p className="lede">
          I'm happy to discuss engineering projects, internships, or anything on this site. Email is the best way to reach me.
        </p>
        <SlideList className="rows">
          {rows.map((row, i) => (
            <div key={row.label} className="rows__row slide-in" {...slideOrder(i)}>
              <dt className="label">{row.label}</dt>
              <dd>
                {row.copy ? (
                  <CopyEmail email={row.value} className="rows__link">
                    {withBreakPoints(row.value)}
                  </CopyEmail>
                ) : row.href ? (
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
        </SlideList>
      </div>
    </section>
  )
}
