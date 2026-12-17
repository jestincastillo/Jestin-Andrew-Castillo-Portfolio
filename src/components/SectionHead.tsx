/**
 * The header that opens each home page section: an index number, a large title,
 * a hairline running to the edge, and a quiet note beside it.
 */
export default function SectionHead({ title, meta, index }: { title: string; meta?: string; index?: number }) {
  return (
    <div className="sechead">
      {index !== undefined && <span className="sechead__index label">{String(index).padStart(2, '0')}</span>}
      <h2 className="sechead__title">{title}</h2>
      <span className="sechead__rule" aria-hidden="true" />
      {meta && <span className="sechead__meta label">{meta}</span>}
    </div>
  )
}
