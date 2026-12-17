import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../lib/useInView'

/**
 * A list (the Skills and Contact rows) whose rows slide in from past the right edge
 * of the screen, like the home page cards. The whole list starts together as soon as
 * its top comes into view, so rows further down are already in place when you reach
 * them; `--order` on each row (see slideOrder) cascades them top to bottom. It plays
 * again each time the list scrolls back into view.
 */
export default function SlideList({ className = '', children }: { className?: string; children: ReactNode }) {
  const [ref, inView] = useInView<HTMLDListElement>({ repeat: true })

  return (
    <dl ref={ref} className={`slide-list ${inView ? 'is-in' : ''} ${className}`}>
      {children}
    </dl>
  )
}

/** Props for one row of a SlideList: `i` is its place in the list (0 first). */
export function slideOrder(i: number) {
  return { style: { '--order': i } as CSSProperties }
}
