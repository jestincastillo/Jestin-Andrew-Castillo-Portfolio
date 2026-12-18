import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { profile } from '../content/profile'
import { designProjects, industryExperience, leadershipPages } from '../content/projects'
import { projectPath } from '../lib/paths'
import Icon from './Icon'
import { useResume } from './ResumeButton'

// Each link opens the home page scrolled to that section (see App.tsx).
const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/contact', label: 'Contact' },
]

// The Experience menu lists every role page, grouped, so a visitor can jump
// straight to one (e.g. Leadership → Longhorn Baja Racing) from anywhere.
const EXPERIENCE_MENU = [
  { heading: 'Industry', items: industryExperience },
  { heading: 'Leadership', items: leadershipPages },
].filter((group) => group.items.length > 0)

// The Projects menu lists every project page in the same order as the home page.
const PROJECTS_MENU = [{ heading: '', items: designProjects }].filter((group) => group.items.length > 0)

const MENUS: Record<string, typeof EXPERIENCE_MENU> = {
  '/experience': EXPERIENCE_MENU,
  '/projects': PROJECTS_MENU,
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const resume = useResume()
  const progressRef = useRef<HTMLDivElement>(null)

  // Reading progress: the line under the nav bar fills as the page scrolls.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = progressRef.current
      if (!el) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      el.style.transform = `scaleX(${p})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [pathname])

  useEffect(() => {
    setOpen(false)
    // Closes the Experience dropdown after choosing an item (it stays open while a link inside has focus).
    if (document.activeElement instanceof HTMLElement && document.activeElement.closest('.nav__drop')) document.activeElement.blur()
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  // A project page counts as being inside its section, e.g. /projects/x → Projects,
  // and leadership pages count as Experience. Home is only active on the home page itself.
  const isActive = (to: string) => {
    if (to === '/') return pathname === '/'
    if (to === '/experience' && pathname.startsWith('/leadership/')) return true
    return pathname === to || pathname.startsWith(`${to}/`)
  }
  const linkClass = (to: string) => () => `nav__link ${isActive(to) ? 'is-active' : ''}`
  const itemClass = (to: string) => `nav__item ${pathname === to ? 'is-active' : ''}`

  // Experience items show the organization; Projects items show the project's name.
  const menuItems = (to: string) =>
    MENUS[to].map((group) => (
      <div key={group.heading || to} className="nav__group">
        {group.heading && <p className="nav__group-head label">{group.heading}</p>}
        {group.items.map((project) => (
          <Link key={project.id} to={projectPath(project)} className={itemClass(projectPath(project))}>
            {to === '/projects' ? project.navLabel ?? project.title : project.org}
          </Link>
        ))}
      </div>
    ))

  const links = (mobile: boolean) =>
    LINKS.map((link) =>
      MENUS[link.to]?.length > 0 ? (
        <div key={link.to} className={mobile ? 'nav__sub' : 'nav__drop'}>
          <NavLink to={link.to} className={linkClass(link.to)} aria-haspopup={mobile ? undefined : 'true'}>
            {link.label}
            {!mobile && <span className="nav__caret" aria-hidden="true">▾</span>}
          </NavLink>
          <div className={mobile ? 'nav__sub-items' : 'nav__menu'}>{menuItems(link.to)}</div>
        </div>
      ) : (
        <NavLink key={link.to} to={link.to} className={linkClass(link.to)}>
          {link.label}
        </NavLink>
      ),
    )

  const resumeLink = resume.available ? (
    <a href={resume.url} download={resume.fileName} className="nav__resume">
      Resume [PDF]
    </a>
  ) : null

  return (
    <header className="nav">
      <div ref={progressRef} className="nav__progress" aria-hidden="true" />
      <div className="shell nav__inner">
        <Link to="/" className="nav__brand">
          {profile.name}
        </Link>

        <nav className="nav__links" aria-label="Main">
          {links(false)}
          {resumeLink}
        </nav>

        <button
          type="button"
          className="nav__burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} size={20} />
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="nav__mobile shell" aria-label="Mobile">
          {links(true)}
          {resumeLink}
        </nav>
      )}
    </header>
  )
}
