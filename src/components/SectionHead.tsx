/** The header that opens each home page section: a large title with a quiet note beside it. */
export default function SectionHead({ title, meta }: { title: string; meta?: string }) {
  return (
    <div className="sechead">
      <h2 className="sechead__title">{title}</h2>
      {meta && <span className="label">{meta}</span>}
    </div>
  )
}
