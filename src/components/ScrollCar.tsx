import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Car 185 (the 2025-2026 Longhorn Baja Racing car) driving along the bottom of
 * the window. Like the reading-progress line under the nav bar, it is at the left
 * edge at the top of the page and reaches the right edge at the bottom. When the
 * scroll direction reverses, the car turns around (a paper-flip turn) while it
 * drives the other way: the turn is spread over about one car length of travel,
 * and finishes on its own if scrolling stops part-way. The wheels roll by the
 * distance travelled. Decorative only: hidden from screen
 * readers, never catches clicks, and hidden for people who prefer reduced motion.
 */
export default function ScrollCar() {
  const carRef = useRef<HTMLDivElement>(null)
  const flipRef = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const car = carRef.current
    const flip = flipRef.current
    if (!car || !flip) return
    const wheels = Array.from(car.querySelectorAll<SVGGElement>('.scar__wheel'))
    let frame = 0
    let lastX: number | null = null
    let angle = 0 // wheel rotation
    let turn = 0 // 0 = facing right, 180 = facing left
    let target = 0
    let idle = 0
    const setTurn = (deg: number, animate: boolean) => {
      turn = deg
      flip.style.transition = animate ? 'transform 300ms ease-out' : 'none'
      flip.style.transform = `rotateY(${deg}deg)`
    }
    setTurn(0, false) // each page starts facing forward

    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      const x = p * (document.documentElement.clientWidth - car.offsetWidth)
      car.style.transform = `translateX(${x}px)`
      // Roll the wheels: distance / tire radius (the tire is ~23.6% of the car's width).
      const dx = lastX === null ? 0 : x - lastX
      lastX = x
      if (dx === 0) return
      angle += (Math.abs(dx) / (car.offsetWidth * 0.236)) * (180 / Math.PI)
      for (const w of wheels) w.style.transform = `rotate(${angle}deg)`
      // Turn toward the direction of travel, 180 degrees per car length driven.
      target = dx > 0 ? 0 : 180
      if (turn !== target) {
        const step = (Math.abs(dx) / car.offsetWidth) * 180
        setTurn(target > turn ? Math.min(target, turn + step) : Math.max(target, turn - step), false)
      }
      // Stopped part-way through a turn: finish it.
      window.clearTimeout(idle)
      idle = window.setTimeout(() => {
        if (turn !== target) setTurn(target, true)
      }, 200)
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
      window.clearTimeout(idle)
    }
  }, [pathname])

  return (
    <div className="scar" aria-hidden="true">
      <div ref={carRef} className="scar__car">
        <div ref={flipRef} className="scar__flip">
          <svg viewBox="18 0 178 115" focusable="false">
            <path className="scar__tube" d="M77 10 L50 49 L50 64" strokeWidth="2.5" strokeLinejoin="round" />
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
