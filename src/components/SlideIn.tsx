import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../lib/useInView'

/**
 * A block that slides in from past the right edge of the screen (fading in as it
 * arrives) every time it scrolls into view, like the home page cards. `order`
 * staggers a group: 0 goes first, then 1, and so on.
 */
export default function SlideIn({ className = '', order = 0, children }: { className?: string; order?: number; children: ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>({ repeat: true })

  return (
    <div ref={ref} className={`slide-in ${inView ? 'is-in' : ''} ${className}`} style={{ '--order': order } as CSSProperties}>
      {children}
    </div>
  )
}
