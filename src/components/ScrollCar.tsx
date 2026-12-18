import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { getProject } from '../content/projects'

// Rugged ground along the bottom of the window: its height (px above the base
// line) at a given x. Fixed bumps of a few sizes, so the same spot of the window
// always has the same terrain.
const GROUND_H = 18 // px tall strip
const GROUND_BASE = 10 // px from the bottom of the window to the lowest ground
const groundAt = (x: number) =>
  Math.max(0, 2.6 + 2 * Math.sin(x / 41) + 1.2 * Math.sin(x / 17 + 1) + 0.7 * Math.sin(x / 7 + 2))

// Where the wheels touch the ground, as fractions of the car's width
// (tire centres at x 47 and 175 in the 178-wide drawing that starts at x 18).
const REAR = (47 - 18) / 178
const FRONT = (175 - 18) / 178

/**
 * Car 185 (the 2025-2026 Longhorn Baja Racing car) driving along the bottom of
 * the window. Like the reading-progress line under the nav bar, it is at the left
 * edge at the top of the page and reaches the right edge at the bottom. When the
 * scroll direction reverses, even slightly, the car plays a full turnaround (a
 * paper-flip turn) while it keeps driving with the scroll. A turn always runs to
 * the end; if the direction has changed again by then, it turns back. The wheels
 * roll by the distance travelled, and the car rides up and over a strip of
 * rugged dirt along the bottom, tilting with the ground under each wheel. The
 * brake light on the rear roll hoop comes on while the car slows down and goes
 * off when it speeds up again or comes to a full stop.
 * Decorative only: hidden from screen
 * readers, never catches clicks, and hidden for people who prefer reduced motion.
 */
export default function ScrollCar() {
  const carRef = useRef<HTMLDivElement>(null)
  const flipRef = useRef<HTMLDivElement>(null)
  const groundRef = useRef<SVGPathElement>(null)
  const edgeRef = useRef<SVGPathElement>(null)
  const { pathname } = useLocation()
  // Project pages can opt out with `hideScrollCar: true` in their content file.
  const [, section, id] = pathname.split('/')
  const hidden = ['projects', 'experience', 'leadership'].includes(section) && !!getProject(id)?.hideScrollCar

  // Draw the terrain across the full width (again whenever the window resizes).
  useEffect(() => {
    const draw = () => {
      const w = document.documentElement.clientWidth
      let edge = ''
      for (let x = 0; x <= w + 4; x += 4) {
        const y = (GROUND_H - GROUND_BASE - groundAt(x)).toFixed(1)
        edge += `${x === 0 ? 'M' : 'L'}${x} ${y} `
      }
      edgeRef.current?.setAttribute('d', edge)
      groundRef.current?.setAttribute('d', `${edge}L${w + 4} ${GROUND_H} L0 ${GROUND_H} Z`)
    }
    if (hidden) return
    draw()
    window.addEventListener('resize', draw)
    return () => window.removeEventListener('resize', draw)
  }, [hidden])

  useEffect(() => {
    const car = carRef.current
    const flip = flipRef.current
    if (!car || !flip) return
    const wheels = Array.from(car.querySelectorAll<SVGGElement>('.scar__wheel'))
    const brake = car.querySelector<SVGRectElement>('.scar__brake')
    let speed = 0 // smoothed px per ms
    let lastT = performance.now()
    let stopped = 0 // timer: no movement for a moment means a full stop
    const setBrake = (on: boolean) => brake?.classList.toggle('is-on', on)
    let frame = 0
    let lastX: number | null = null
    let lastY = Math.max(0, window.scrollY)
    let angle = 0 // wheel rotation
    let facing = 0 // 0 = facing right, 180 = facing left
    let heading = 0 // the way the car is currently driving
    let turning = 0 // timer while a turn is playing
    const TURN_MS = 350
    const startTurn = () => {
      facing = heading
      flip.style.transition = `transform ${TURN_MS}ms cubic-bezier(0.2, 0.7, 0.3, 1)`
      flip.style.transform = `rotateY(${facing}deg)`
      turning = window.setTimeout(() => {
        turning = 0
        if (heading !== facing) startTurn() // the direction changed again mid-turn
      }, TURN_MS)
    }
    flip.style.transition = 'none'
    flip.style.transform = 'rotateY(0deg)' // each page starts facing forward

    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      const x = p * (document.documentElement.clientWidth - car.offsetWidth)
      // Ride on the ground: lift to the average height under the two wheels and
      // tilt by the difference (the higher wheel lifts that end of the car).
      const cw = car.offsetWidth
      const rearH = groundAt(x + REAR * cw)
      const frontH = groundAt(x + FRONT * cw)
      const lift = (rearH + frontH) / 2
      const tilt = (-Math.atan2(frontH - rearH, (FRONT - REAR) * cw) * 180) / Math.PI
      car.style.transform = `translate(${x}px, ${-lift}px) rotate(${tilt}deg)`
      // Roll the wheels: distance / tire radius (the tire is ~23.6% of the car's width).
      const dx = lastX === null ? 0 : x - lastX
      lastX = x
      const now = performance.now()
      const dt = Math.max(1, now - lastT)
      lastT = now
      if (dx !== 0) {
        angle += (Math.abs(dx) / (car.offsetWidth * 0.236)) * (180 / Math.PI)
        for (const w of wheels) w.style.transform = `rotate(${angle}deg)`
        // Brake light: on while slowing down, off while speeding up.
        const next = speed * 0.5 + (Math.abs(dx) / dt) * 0.5
        if (next < speed * 0.85) setBrake(true)
        else if (next > speed * 1.1) setBrake(false)
        speed = next
        // ...and off once the car has come to a full stop.
        window.clearTimeout(stopped)
        stopped = window.setTimeout(() => {
          speed = 0
          setBrake(false)
        }, 150)
      }
      // Face the way the reader is scrolling. Go by the scroll itself, not the
      // car's position: the page can grow as images load, which nudges the car
      // back while the reader is still scrolling down. Ignore tiny jitters too.
      const y = Math.max(0, window.scrollY)
      const dy = y - lastY
      if (Math.abs(dy) < 4) return
      lastY = y
      heading = dy > 0 ? 0 : 180
      if (!turning && heading !== facing) startTurn()
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
      window.clearTimeout(turning)
      window.clearTimeout(stopped)
      setBrake(false)
    }
  }, [pathname, hidden])

  if (hidden) return null

  return (
    <div className="scar" aria-hidden="true">
      <svg className="scar__ground" height={GROUND_H} focusable="false">
        <path ref={groundRef} className="scar__dirt" />
        <path ref={edgeRef} className="scar__dirt-edge" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <div ref={carRef} className="scar__car">
        <div ref={flipRef} className="scar__flip">
          <svg viewBox="18 0 178 115" focusable="false">
            <path className="scar__tube" d="M77 10 L50 49 L50 64" strokeWidth="2.5" strokeLinejoin="round" />
            <rect className="scar__brake" x="66" y="-0.5" width="16" height="9" rx="2" />
            <path className="scar__panel" d="M60 17 L78.4 15 L86.5 50 L57 51 Z" />
            <text className="scar__number" x="60" y="39">
              185
            </text>
            <circle className="scar__helmet" cx="94" cy="28" r="11" />
            <rect className="scar__orange" x="96" y="25" width="10" height="6" />
            <path className="scar__suit" d="M84.5 40 L97 40 Q100 40 101 43 L104 60 L89 60 Z" />
            <path
              className="scar__arm"
              d="M95 44 L110 49.5 L125.5 46"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="scar__tube"
              d="M89 61 L77 9 L134 10 Q140 11 141 17 L155 61"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path className="scar__shock" d="M84 37 L60 70" strokeWidth="2.5" />
            <path className="scar__spring" d="M70 53 l-5 1 l2 4 l-5 1 l2 4 l-5 1 l2 4 l-4 1" strokeWidth="1.4" />
            <path className="scar__steel" d="M126 47 L147 61" strokeWidth="2" strokeLinecap="round" />
            <path className="scar__steel" d="M123.5 51 L129.5 41.5" strokeWidth="3.2" strokeLinecap="round" />
            <path className="scar__orange-dark" d="M89 61 L148 61 L150 87 L95.3 87 Z" />
            <path
              className="scar__orange-dark"
              d="M146.5 60.8 L158 54 Q172 56 191 62 L191 72 L162 72 L166 78 L160 87 L149.5 87 Z"
            />
            <path className="scar__orange" d="M147 61 L158 54 Q172 56 191 62 L191 64.5 Z" />
            <path className="scar__tube" d="M89 61 L95.3 88.5" strokeWidth="3" strokeLinecap="round" />
            <path className="scar__tube" d="M58 88.5 L160 88.5" strokeWidth="2.8" strokeLinecap="round" />
            {[47, 175].map((cx) => (
              <g key={cx} className="scar__wheel">
                <circle className="scar__tire" cx={cx} cy="93" r="26" />
                <circle className="scar__tread" cx={cx} cy="93" r="23.5" strokeWidth="5" strokeDasharray="5 3.4" />
                <circle className="scar__rim" cx={cx} cy="93" r="12" strokeWidth="2.5" />
                <circle className="scar__hub" cx={cx} cy="93" r="4" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </div>
  )
}
