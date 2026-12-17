import { useEffect, useRef, useState } from 'react'

/**
 * True once the element has scrolled into view. Used to fade and drift images
 * into place, and to slide the home page cards in.
 *
 * By default it stays true after the first time. With `repeat`, it turns false
 * again once the element has left the screen completely, so the entrance plays
 * every time the element comes back into view.
 *
 * Browsers without IntersectionObserver, and people who prefer reduced motion,
 * get `true` right away so nothing is ever hidden.
 */
export function useInView<T extends Element>({ repeat = false }: { repeat?: boolean } = {}) {
  const ref = useRef<T>(null)
  const [skip] = useState(
    () =>
      typeof IntersectionObserver === 'undefined' ||
      (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches),
  )
  const [inView, setInView] = useState(skip)

  useEffect(() => {
    const el = ref.current
    if (skip || !el) return
    if (inView && !repeat) return

    // Comes into view: a little before its top reaches the bottom of the screen.
    const enter = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          if (!repeat) enter.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    enter.observe(el)

    // Leaves the screen entirely, above or below: reset, so the entrance can play
    // again. (Only above/below counts: a card sliding in from the right is briefly
    // off screen sideways, and that mustn't reset it.)
    const leave = repeat
      ? new IntersectionObserver((entries) => {
          const gone = entries.every(
            (e) => !e.isIntersecting && (e.boundingClientRect.bottom <= 0 || e.boundingClientRect.top >= window.innerHeight),
          )
          if (gone) setInView(false)
        })
      : null
    leave?.observe(el)

    return () => {
      enter.disconnect()
      leave?.disconnect()
    }
  }, [inView, repeat, skip])

  return [ref, inView] as const
}
