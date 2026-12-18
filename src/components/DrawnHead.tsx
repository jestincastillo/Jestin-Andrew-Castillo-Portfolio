import type { ReactNode } from 'react'
import { useInView } from '../lib/useInView'
import DrawRule from './DrawRule'

/**
 * A subpage heading with an underline. When it scrolls into view, the underline
 * draws itself from left to right under the title (again each time it comes back
 * into view), and the content after the heading rises in the first time (the same entrance as the home page section headers).
 */
export default function DrawnHead({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`drawn-head draw ${inView ? 'is-in' : ''} ${className}`}>
      <h2 className="drawn-head__title">{children}</h2>
      <DrawRule />
    </div>
  )
}
