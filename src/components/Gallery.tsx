import { useState, type CSSProperties } from 'react'
import type { ProjectImage } from '../types'
import ImageFrame from './ImageFrame'
import Lightbox from './Lightbox'

interface GalleryProps {
  images: ProjectImage[]
  columns?: 1 | 2 | 3
  /** Center the images and captions instead of lining them up on the left. */
  centered?: boolean
  /** Figure number prefix, e.g. "2.3" → captions read "FIG. 2.3.1". */
  figPrefix?: string
}

/** A grid of captioned images. Clicking one opens it full-screen. */
export default function Gallery({ images, columns, centered = false, figPrefix }: GalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const cols = columns ?? (images.length === 1 ? 1 : 2)

  return (
    <>
      <div className={`gallery ${centered ? 'gallery--centered' : ''}`} style={{ '--cols': cols } as CSSProperties}>
        {images.map((image, i) => (
          <figure key={`${image.src}-${i}`} className="gallery__item">
            <ImageFrame image={image} fit={cols === 1 ? 'natural' : 'contain'} onOpen={() => setOpenIndex(i)} />
            {(image.caption || figPrefix) && (
              <figcaption>
                {figPrefix && <span className="fig">FIG. {figPrefix}.{i + 1}</span>}
                {image.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox images={images} index={openIndex} onClose={() => setOpenIndex(null)} onChange={setOpenIndex} />
      )}
    </>
  )
}
