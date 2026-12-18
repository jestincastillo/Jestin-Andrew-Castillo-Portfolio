import { createPortal } from 'react-dom'
import { imageUrl } from '../lib/paths'
import type { ProjectImage } from '../types'

/**
 * A dimmed picture behind a whole page. It's pinned to the screen with plain CSS
 * (no scroll script), so it stays perfectly in place while the page scrolls over
 * it. Rendered straight into <body> so page transitions can't unpin it.
 *
 * fit 'cover' fills the screen; fit 'height' shows the picture's full height and
 * trims only the sides. blur sets the blur in px (default 3); topFade sets how far the top fade reaches.
 */
export default function PageBackground({
  image,
  fit = 'cover',
  blur,
  topFade,
}: {
  image: ProjectImage
  fit?: 'cover' | 'height'
  blur?: number
  topFade?: string
}) {
  return createPortal(
    <div
      className={`page-photo ${fit === 'height' ? 'page-photo--height' : ''}`}
      style={
        {
          ...(topFade && { '--fade-top': topFade }),
          ...(blur !== undefined && { '--photo-blur': `${blur}px` }),
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <img src={imageUrl(image.src)} alt="" style={image.focus ? { objectPosition: image.focus } : undefined} />
    </div>,
    document.body,
  )
}
