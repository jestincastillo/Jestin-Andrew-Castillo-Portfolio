import { useEffect, useState } from 'react'

const START_DELAY = 500 // ms of blinking cursor before typing starts
const PER_CHAR = 32 // ms per character

/**
 * A subpage title that types itself out after a blinking cursor, then the cursor
 * fades away. An invisible copy of the full title holds the layout, so nothing
 * below it moves while it types. Screen readers get the whole title at once, and
 * people who prefer reduced motion see it straight away with no cursor.
 */
export default function TypedTitle({ title, className = '' }: { title: string; className?: string }) {
  const [count, setCount] = useState(0)
  const [skip] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)

  useEffect(() => {
    if (skip) return
    setCount(0)
    let interval = 0
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setCount((n) => {
          if (n + 1 >= title.length) window.clearInterval(interval)
          return Math.min(n + 1, title.length)
        })
      }, PER_CHAR)
    }, START_DELAY)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(interval)
    }
  }, [title, skip])

  const done = skip || count >= title.length

  return (
    <h1 className={`typed ${done ? 'is-done' : ''} ${className}`}>
      <span className="visually-hidden">{title}</span>
      <span className="typed__ghost" aria-hidden="true">
        {title}
      </span>
      <span className="typed__text" aria-hidden="true">
        {skip ? title : title.slice(0, count)}
        {!skip && <span className="typed__cursor" />}
      </span>
    </h1>
  )
}
