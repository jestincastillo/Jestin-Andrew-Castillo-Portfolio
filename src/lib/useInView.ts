import { useEffect, useRef, useState } from 'react'

/**
 * True once the element has scrolled into view (and stays true). Used to fade
 * and drift images into place. Browsers without IntersectionObserver, and people
 * who prefer reduced motion, get `true` right away so nothing is ever hidden.
 */
export function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(
    () =>
      typeof IntersectionObserver === 'undefined' ||
      (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches),
  )

  useEffect(() => {
    if (inView || !ref.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [inView])

  return [ref, inView] as const
}
