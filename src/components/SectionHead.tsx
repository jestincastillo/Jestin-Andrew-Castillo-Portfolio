import { useInView } from '../lib/useInView'

/**
 * The header that opens each home page section: an index number, a large title,
 * underlined, and a quiet note beside it. When it scrolls into view, the
 * underline draws itself from left to right under the title, then the note and
 * the paragraph under the header rise in.
 */
export default function SectionHead({ title, meta, index }: { title: string; meta?: string; index?: number }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`sechead draw ${inView ? 'is-in' : ''}`}>
      {index !== undefined && <span className="sechead__index label">{String(index).padStart(2, '0')}</span>}
      <span className="sechead__titlewrap">
        <h2 className="sechead__title">{title}</h2>
        <span className="sechead__rule draw__rule" aria-hidden="true" />
      </span>
      {meta && <span className="sechead__meta label">{meta}</span>}
    </div>
  )
}
