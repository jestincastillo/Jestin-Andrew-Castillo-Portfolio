import { profile } from '../content/profile'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <p className="label">
          © {new Date().getFullYear()} {profile.name} // {profile.location}
        </p>
        <div className="footer__links">
          <a href={`mailto:${profile.email}`} className="label-link">
            Email
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="label-link">
            LinkedIn ↗
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="label-link">
            GitHub ↗
          </a>
        </div>
      </div>
    </footer>
  )
}
