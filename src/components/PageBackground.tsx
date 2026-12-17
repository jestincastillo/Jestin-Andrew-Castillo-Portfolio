import { createPortal } from 'react-dom'
import { imageUrl } from '../lib/paths'
import type { ProjectImage } from '../types'

/**
 * A dimmed picture behind a whole page. It's pinned to the screen with plain CSS
 * (no scroll script), so it stays perfectly in place while the page scrolls over
 * it. Rendered straight into <body> so page transitions can't unpin it.
 */
export default function PageBackground({ image }: { image: ProjectImage }) {
  return createPortal(
    <div className="page-photo" aria-hidden="true">
      <img src={imageUrl(image.src)} alt="" style={image.focus ? { objectPosition: image.focus } : undefined} />
    </div>,
    document.body,
  )
}
