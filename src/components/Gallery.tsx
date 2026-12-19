import { useState, type CSSProperties } from 'react'
import type { ProjectImage } from '../types'
import ImageFrame from './ImageFrame'
import Lightbox from './Lightbox'

interface GalleryProps {
  images: ProjectImage[]
  columns?: 1 | 2 | 3
  /** Center the images and captions instead of lining them up on the left. */
  centered?: boolean
  /** 'small' caps the gallery's width, for reference diagrams that don't need to be large. */
  size?: 'small'
  /** Tall, narrow picture boxes, so portrait photos fill them and show larger. */
  tall?: boolean
}

/** A grid of captioned images. Clicking one opens it full-screen. */
export default function Gallery({ images, columns, centered = false, size, tall = false }: GalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const cols = columns ?? (images.length === 1 ? 1 : 2)

  return (
    <>
      <div className={`gallery ${centered ? 'gallery--centered' : ''} ${size === 'small' ? 'gallery--small' : ''} ${tall ? 'gallery--tall' : ''}`} style={{ '--cols': cols } as CSSProperties}>
        {images.map((image, i) => (
          <figure key={`${image.src}-${i}`} className="gallery__item">
            <ImageFrame image={image} fit={cols === 1 ? 'natural' : 'contain'} onOpen={() => setOpenIndex(i)} />
            {image.caption && <figcaption>{image.caption}</figcaption>}
          </figure>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox images={images} index={openIndex} onClose={() => setOpenIndex(null)} onChange={setOpenIndex} />
      )}
    </>
  )
}
