import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ScrollCar from './components/ScrollCar'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProjectDetail from './pages/ProjectDetail'

// One scrolling home page holds Projects, Experience, Skills and Contact.
// /projects, /experience, /skills and /contact open that page scrolled to the
// matching section, so old links and the navbar both work.
export default function App() {
  const { pathname } = useLocation()
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main id="main">
        {/* Keyed on the URL so each page change replays the fade-and-unblur entrance. */}
        <div key={pathname} className="page-enter">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Home section="projects" />} />
          <Route path="/experience" element={<Home section="experience" />} />
          <Route path="/skills" element={<Home section="skills" />} />
          <Route path="/contact" element={<Home section="contact" />} />
          <Route path="/about" element={<Home section="experience" />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/experience/:id" element={<ProjectDetail />} />
          <Route path="/leadership/:id" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </div>
      </main>
      <Footer />
      <ScrollCar />
    </>
  )
}
