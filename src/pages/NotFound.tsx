import { Link } from 'react-router-dom'
import SectionHead from '../components/SectionHead'
import { usePageTitle } from '../lib/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <section className="band">
      <div className="shell">
        <SectionHead title="Page not found" meta="404" />
        <div className="notfound">
          <h1 className="dossier__title">That page doesn't exist.</h1>
          <p className="lede">It may have moved. Head back to the index.</p>
          <div className="hero__actions">
            <Link to="/" className="btn btn--primary">
              Home -&gt;
            </Link>
            <Link to="/projects" className="btn btn--line">
              Projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
