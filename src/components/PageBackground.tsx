import { createPortal } from 'react-dom'
import { imageUrl } from '../lib/paths'
import type { ProjectImage } from '../types'

/**
 * A dimmed picture behind a whole page. It's pinned to the screen with plain CSS
 * (no scroll script), so it stays perfectly in place while the page scrolls over
 * it. Rendered straight into <body> so page transitions can't unpin it.
 *
 * fit 'cover' fills the screen; fit 'height' shows the picture's full height and
 * trims only the sides. blur=false shows it sharp; topFade sets how far the top fade reaches.
 */
export default function PageBackground({
  image,
  fit = 'cover',
  blur = true,
  topFade,
}: {
  image: ProjectImage
  fit?: 'cover' | 'height'
  blur?: boolean
  topFade?: string
}) {
  return createPortal(
    <div
      className={`page-photo ${fit === 'height' ? 'page-photo--height' : ''} ${blur ? '' : 'page-photo--sharp'}`}
      style={topFade ? ({ '--fade-top': topFade } as React.CSSProperties) : undefined}
      aria-hidden="true"
    >
      <img src={imageUrl(image.src)} alt="" style={image.focus ? { objectPosition: image.focus } : undefined} />
    </div>,
    document.body,
  )
}
