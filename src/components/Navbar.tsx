import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { profile } from '../content/profile'
import Icon from './Icon'
import { useResume } from './ResumeButton'

// Each link opens the home page scrolled to that section (see App.tsx).
const LINKS = [
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills', label: 'Skills' },
  { to: '/contact', label: 'Contact' },
]

/** Initials for the monogram, e.g. "Jestin Andrew Castillo" → "JAC". */
const monogram = profile.name
  .split(/\s+/)
  .map((w) => w[0])
  .join('')
  .toUpperCase()

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const resume = useResume()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  // A project page counts as being inside its section, e.g. /projects/x → PROJECTS.
  const linkClass = (to: string) => () => `nav__link ${pathname === to || pathname.startsWith(`${to}/`) ? 'is-active' : ''}`

  const links = LINKS.map((link, i) => (
    <NavLink key={link.to} to={link.to} className={linkClass(link.to)}>
      <span className="nav__num">{String(i + 1).padStart(2, '0')} //</span> {link.label}
    </NavLink>
  ))

  const resumeLink = resume.available ? (
    <a href={resume.url} download={resume.fileName} className="nav__resume">
      Resume <span className="nav__resume-tag">[PDF]</span>
    </a>
  ) : null

  return (
    <header className="nav">
      <div className="shell nav__inner">
        <Link to="/" className="nav__brand" aria-label={`${profile.name}, home`}>
          <span className="nav__mono">{monogram}</span>
          <span className="nav__name">{profile.name}</span>
        </Link>

        <nav className="nav__links" aria-label="Main">
          {links}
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
        <nav id="mobile-menu" className="nav__mobile" aria-label="Mobile">
          {links}
          {resumeLink}
        </nav>
      )}
    </header>
  )
}
