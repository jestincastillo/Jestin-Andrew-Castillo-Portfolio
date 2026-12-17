import { useEffect, useRef } from 'react'
import { imageUrl } from '../lib/paths'
import type { ProjectImage } from '../types'

/**
 * A full-width photo behind a home page section. It fades in as the section
 * scrolls into view, stays at full strength while the section fills the screen,
 * and fades out again as the section scrolls away.
 */
export default function SectionPhoto({ image }: { image: ProjectImage }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const section = el?.parentElement
    if (!el || !section) return
    // People who prefer reduced motion just see the photo.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.opacity = '1'
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      // -1 when the section is just below the screen, 0 when its middle is at the
      // middle of the screen, 1 when it has just left the top.
      const t = (vh / 2 - (rect.top + rect.height / 2)) / (rect.height / 2 + vh / 2)
      const opacity = Math.min(1, Math.max(0, (1 - Math.abs(t)) * 1.6))
      el.style.opacity = opacity.toFixed(3)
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
  }, [])

  return (
    <div ref={ref} className="section__photo" aria-hidden="true">
      <img src={imageUrl(image.src)} alt="" loading="lazy" decoding="async" style={{ objectPosition: image.focus }} />
      {image.caption && <span className="section__photo-credit label">{image.caption}</span>}
    </div>
  )
}
