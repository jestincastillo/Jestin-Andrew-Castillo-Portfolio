import { useEffect, useRef, useState } from 'react'
import { imageUrl, publicUrl } from '../lib/paths'
import { useInView } from '../lib/useInView'
import type { ProjectVideo } from '../types'
import Icon from './Icon'

/**
 * A short muted clip that loops quietly once it scrolls into view, with
 * controls to unmute or pause. People who prefer reduced motion get a paused
 * clip they can start themselves. If the file hasn't been added yet, a
 * placeholder shows where to put it (locally) or "Video coming soon" (live site).
 */
export default function VideoClip({ video }: { video: ProjectVideo }) {
  const [failed, setFailed] = useState(false)
  const [frameRef, inView] = useInView<HTMLElement>()
  const videoRef = useRef<HTMLVideoElement>(null)
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  // Start playing only once visible, so the page doesn't download it up front.
  useEffect(() => {
    if (inView && !reduceMotion) videoRef.current?.play().catch(() => {})
  }, [inView, reduceMotion])

  // A clip that hasn't been added yet keeps its spot, like a missing picture.
  if (failed) {
    return (
      <figure className="clip is-in">
        <div className="frame frame--missing clip__frame">
          <div className="frame__placeholder">
            <Icon name="image" size={26} />
            <span>{import.meta.env.DEV ? 'Add video clip' : 'Video coming soon'}</span>
            {import.meta.env.DEV && <code>public/{video.src}</code>}
          </div>
        </div>
        {video.caption && <figcaption>{video.caption}</figcaption>}
      </figure>
    )
  }

  return (
    <figure ref={frameRef} className={`clip ${inView ? 'is-in' : ''}`}>
      <div className="clip__frame">
        <video
          ref={videoRef}
          src={inView ? publicUrl(video.src) : undefined}
          poster={video.poster ? imageUrl(video.poster) : undefined}
          muted
          loop
          playsInline
          controls
          preload="none"
          // Hide only when the file is missing or unplayable (code 4), not on a
          // passing network hiccup, which the browser retries on its own.
          onError={(e) => e.currentTarget.error?.code === 4 && setFailed(true)}
        />
      </div>
      {video.caption && <figcaption>{video.caption}</figcaption>}
    </figure>
  )
}
