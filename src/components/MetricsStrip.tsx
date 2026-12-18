import type { ProjectMetric } from '../types'
import CountUp from './CountUp'

/** A row of hard numbers: tiny mono label on top, bold value underneath (counting up as it scrolls into view). */
export default function MetricsStrip({ metrics, large = false }: { metrics?: ProjectMetric[]; large?: boolean }) {
  if (!metrics || metrics.length === 0) return null
  return (
    <dl className={`metrics ${large ? 'metrics--large' : ''}`}>
      {metrics.map((m) => (
        <div key={m.label} className="metrics__cell">
          <dt className="label">{m.label}</dt>
          <dd className="metrics__value">
            <CountUp value={m.value} />
          </dd>
        </div>
      ))}
    </dl>
  )
}
