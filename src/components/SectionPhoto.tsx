import { useEffect, useRef } from 'react'
import { imageUrl } from '../lib/paths'
import type { ProjectImage } from '../types'

/**
 * A full-width photo behind a home page section. It fades in gradually while the
 * section scrolls up into view and fades out gradually while it scrolls away.
 *
 * fit 'cover' fills the section; fit 'height' shows the picture's full height and
 * trims only the sides.
 */
export default function SectionPhoto({ image, fit = 'cover' }: { image: ProjectImage; fit?: 'cover' | 'height' }) {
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
      const clamp = (v: number) => Math.min(1, Math.max(0, v))
      // Fades in the whole time the section's top edge travels up the screen
      // (bottom of the screen -> top), and fades out the whole time its bottom
      // edge does the same, so the viewer sees both happen as they scroll.
      const fadeIn = clamp((vh - rect.top) / vh)
      const fadeOut = clamp(rect.bottom / vh)
      const t = Math.min(fadeIn, fadeOut)
      const eased = t * t * (3 - 2 * t) // smoothstep: eases in and out of each fade
      el.style.opacity = eased.toFixed(3)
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
    <div ref={ref} className={`section__photo ${fit === 'height' ? 'section__photo--height' : ''}`} aria-hidden="true">
      <img src={imageUrl(image.src)} alt="" loading="lazy" decoding="async" style={{ objectPosition: image.focus }} />
      {image.caption && <span className="section__photo-credit label">{image.caption}</span>}
    </div>
  )
}
