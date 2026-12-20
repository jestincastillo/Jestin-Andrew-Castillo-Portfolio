import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { ProjectImage } from '../types'
import Icon from './Icon'
import ZoomableImage from './ZoomableImage'

/** Matches the fade-out length of .lightbox--closing in global.css. */
const CLOSE_MS = 260

interface LightboxProps {
  images: ProjectImage[]
  index: number
  onClose: () => void
  onChange: (index: number) => void
}

/** Full-screen image viewer. Esc, the X, or a click outside the picture closes it; arrow keys move between images. */
export default function Lightbox({ images, index, onClose, onChange }: LightboxProps) {
  const image = images[index]
  const many = images.length > 1
  const prev = () => onChange((index - 1 + images.length) % images.length)
  const next = () => onChange((index + 1) % images.length)

  // Closing fades the viewer out first (see .lightbox--closing), then unmounts it.
  const [closing, setClosing] = useState(false)
  const closeTimer = useRef<number>()
  const close = () => {
    if (closing) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return onClose()
    setClosing(true)
    closeTimer.current = window.setTimeout(onClose, CLOSE_MS)
  }
  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (many && e.key === 'ArrowLeft') prev()
      if (many && e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  // Stop the page behind the viewer from scrolling while it's open.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return createPortal(
    <div className={`lightbox ${closing ? 'lightbox--closing' : ''}`} role="dialog" aria-modal="true" aria-label={image.caption ?? 'Image viewer'} onClick={close}>
      <button type="button" className="lightbox__close" onClick={close} aria-label="Close image viewer">
        <Icon name="close" size={20} />
      </button>

      {many && (
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={(e) => {
            e.stopPropagation()
            prev()
          }}
          aria-label="Previous image"
        >
          <Icon name="chevronLeft" size={22} />
        </button>
      )}

      {/* The figure is as wide as the screen allows, so a narrow picture leaves empty space
          beside it. A click there closes the viewer, like a click anywhere else outside the
          picture; only the picture, its zoom buttons, and the caption keep it open. */}
      <figure
        className="lightbox__figure"
        onClick={(e) => {
          e.stopPropagation()
          const keepOpen = (e.target as HTMLElement).closest('.zoom__box, .zoom__controls button, .zoom__level, .lightbox__frame, figcaption')
          if (!keepOpen) close()
        }}
      >
        <ZoomableImage key={image.src} image={image} />
        {(image.caption || many) && (
          <figcaption>
            {image.caption}
            {many && (
              <span className="lightbox__count">
                {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
            )}
          </figcaption>
        )}
      </figure>

      {many && (
        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          onClick={(e) => {
            e.stopPropagation()
            next()
          }}
          aria-label="Next image"
        >
          <Icon name="chevronRight" size={22} />
        </button>
      )}
    </div>,
    document.body,
  )
}
