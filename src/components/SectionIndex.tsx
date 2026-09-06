// Editorial section indexer: "01 / SELECTED WORK" style marker with hairline rule.
export default function SectionIndex({ number, label }: { number: string; label: string }) {
  return (
    <div className="section-index">
      <span className="section-index-number" aria-hidden="true">
        {number}
      </span>
      <h2 className="section-index-label">{label}</h2>
      <span className="section-index-rule" aria-hidden="true" />
    </div>
  )
}
