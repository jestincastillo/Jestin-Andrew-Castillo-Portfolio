import type { ProjectMetric } from '../types'

/** A row of hard numbers: tiny mono label on top, bold value underneath, hairline dividers. */
export default function MetricsStrip({ metrics, large = false }: { metrics?: ProjectMetric[]; large?: boolean }) {
  if (!metrics || metrics.length === 0) return null
  return (
    <dl className={`metrics ${large ? 'metrics--large' : ''}`} style={{ gridTemplateColumns: `repeat(${metrics.length}, minmax(0, 1fr))` }}>
      {metrics.map((m) => (
        <div key={m.label} className="metrics__cell">
          <dt className="label">{m.label}</dt>
          <dd className="metrics__value">{m.value}</dd>
        </div>
      ))}
    </dl>
  )
}
