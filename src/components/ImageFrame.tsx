import { useState, type CSSProperties, type SyntheticEvent } from 'react'
import { imageUrl } from '../lib/paths'
import { useInView } from '../lib/useInView'
import type { ProjectImage } from '../types'
import Icon from './Icon'

interface ImageFrameProps {
  image?: ProjectImage
  /**
   * cover   – fills a fixed-shape box, cropping edges
   * contain – fits inside a fixed-shape box without cropping (image grids)
   * natural – keeps the picture's own shape (single large images)
   */
  fit?: 'cover' | 'contain' | 'natural'
  className?: string
  /** If given, clicking the image calls this (used to open the lightbox). */
  onOpen?: () => void
  /** Screen-reader label for the click, when it does something other than enlarge the image. */
  openLabel?: string
  eager?: boolean
  /** A second view that crossfades in on hover (mouse only), e.g. a CAD render behind a photo. */
  altImage?: ProjectImage
}

/**
 * Shows an image (fading and drifting into place when it scrolls into view),
 * or a placeholder box if the image hasn't been added yet. While running
 * locally (npm run dev) the placeholder shows exactly which file path it's looking for.
 */
export default function ImageFrame({ image, fit = 'natural', className = '', onOpen, openLabel, eager, altImage }: ImageFrameProps) {
  const src = image?.src ? imageUrl(image.src) : ''
  const altSrc = altImage?.src ? imageUrl(altImage.src) : ''
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const [altFailed, setAltFailed] = useState(false)
  const [ref, inView] = useInView<HTMLDivElement>()
  // Each picture's own width/height ratio, so a frame can take the shape of whichever picture it shows.
  const [ratio, setRatio] = useState<number | null>(null)
  const [altRatio, setAltRatio] = useState<number | null>(null)
  const missing = !src || failedSrc === src
  const showAlt = !missing && altSrc && !altFailed
  const ratioOf = (e: SyntheticEvent<HTMLImageElement>) => e.currentTarget.naturalWidth / e.currentTarget.naturalHeight || null

  const img = !missing && (
    <>
      <img
        className="frame__img"
        src={src}
        alt={image?.alt ?? image?.caption ?? ''}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={image?.focus ? { objectPosition: image.focus } : undefined}
        onLoad={(e) => setRatio(ratioOf(e))}
        onError={() => setFailedSrc(src)}
      />
      {showAlt && (
        <img
          className="frame__img frame__img--alt"
          src={altSrc}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          style={altImage?.focus ? { objectPosition: altImage.focus } : undefined}
          onLoad={(e) => setAltRatio(ratioOf(e))}
          onError={() => setAltFailed(true)}
        />
      )}
    </>
  )

  const shape = {
    ...(ratio ? { '--ar': ratio } : {}),
    ...(altRatio ? { '--ar-alt': altRatio } : {}),
  } as CSSProperties

  return (
    <div
      ref={ref}
      style={shape}
      className={`frame reveal frame--${fit} ${missing ? 'frame--missing' : ''} ${showAlt ? 'frame--swap' : ''} ${inView ? 'is-in' : ''} ${className}`}
    >
      {missing ? (
        <Placeholder src={image?.src} />
      ) : onOpen ? (
        <button type="button" className="frame__button" onClick={onOpen} aria-label={openLabel ?? `Enlarge image${image?.caption ? `: ${image.caption}` : ''}`}>
          {img}
        </button>
      ) : (
        img
      )}
    </div>
  )
}

function Placeholder({ src }: { src?: string }) {
  const expectedPath = src && !/^(https?:)?\/\//.test(src) ? `public/images/${src.replace(/^\/+/, '').replace(/^(public\/)?images\//, '')}` : null
  return (
    <div className="frame__placeholder">
      <Icon name="image" size={26} />
      <span>{import.meta.env.DEV ? 'Add image' : 'Image coming soon'}</span>
      {import.meta.env.DEV && expectedPath && <code>{expectedPath}</code>}
    </div>
  )
}
