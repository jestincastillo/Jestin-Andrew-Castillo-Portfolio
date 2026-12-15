import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { profile } from '../content/profile'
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

  // A project page counts as being inside its section, e.g. /projects/x → Projects.
  // Home is only active on the home page itself.
  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`))
  const linkClass = (to: string) => () => `nav__link ${isActive(to) ? 'is-active' : ''}`

  const links = LINKS.map((link) => (
    <NavLink key={link.to} to={link.to} className={linkClass(link.to)}>
      {link.label}
    </NavLink>
  ))

  const resumeLink = resume.available ? (
    <a href={resume.url} download={resume.fileName} className="nav__resume">
      Resume [PDF]
    </a>
  ) : null

  return (
    <header className="nav">
      <div className="shell nav__inner">
        <Link to="/" className="nav__brand">
          {profile.name}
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
        <nav id="mobile-menu" className="nav__mobile shell" aria-label="Mobile">
          {links}
          {resumeLink}
        </nav>
      )}
    </header>
  )
}
