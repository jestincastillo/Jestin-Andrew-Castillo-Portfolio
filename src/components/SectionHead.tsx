/** The thin header bar that opens each section: "01 // PROJECTS ........ 3 ENTRIES". */
export default function SectionHead({ num, title, meta }: { num: string; title: string; meta?: string }) {
  return (
    <div className="sechead">
      <h2 className="sechead__title label">
        <span className="sechead__num">{num} //</span> {title}
      </h2>
      {meta && <span className="label">{meta}</span>}
    </div>
  )
}
