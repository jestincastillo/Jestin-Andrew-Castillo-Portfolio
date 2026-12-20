import { profile } from '../content/profile'
import CopyEmail from './CopyEmail'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <p className="label">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="footer__links">
          <CopyEmail email={profile.email} className="label-link">
            Email
          </CopyEmail>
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
