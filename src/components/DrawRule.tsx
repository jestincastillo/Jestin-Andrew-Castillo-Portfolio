import { useInView } from '../lib/useInView'

/**
 * The underline under a section title. It sweeps in from left to right every
 * time it scrolls into view, and resets once it has left the screen (above or
 * below), so it draws again on the way back.
 */
export default function DrawRule({ className = '' }: { className?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>({ repeat: true })
  return <span ref={ref} className={`draw__rule ${inView ? 'is-drawn' : ''} ${className}`} aria-hidden="true" />
}
