import { useEffect, useState } from 'react'
import { useInView } from '../lib/useInView'

/**
 * Shows a stat like "2000 N" or "> 15" with its number counting up from zero the
 * first time it scrolls into view, easing out as it lands. Text around the number
 * stays put; values with no number ("Dec 2027" has one, "N/A" doesn't) are shown
 * as they are. Screen readers always get the final value, and people who prefer
 * reduced motion see it straight away.
 */
export default function CountUp({ value }: { value: string }) {
  const match = value.match(/\d[\d,]*(?:\.\d+)?/)
  const [ref, inView] = useInView<HTMLSpanElement>()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!inView || !match) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1)
      return
    }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1400)
      setProgress(1 - Math.pow(1 - t, 3)) // ease out: fast at first, settling at the end
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!match) return <>{value}</>

  const raw = match[0]
  const target = parseFloat(raw.replace(/,/g, ''))
  const decimals = raw.split('.')[1]?.length ?? 0
  const current = (target * progress).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: raw.includes(','),
  })
  const before = value.slice(0, match.index)
  const after = value.slice((match.index ?? 0) + raw.length)

  return (
    <span ref={ref} className="countup">
      <span aria-hidden="true">
        {before}
        {current}
        {after}
      </span>
      <span className="visually-hidden">{value}</span>
    </span>
  )
}
