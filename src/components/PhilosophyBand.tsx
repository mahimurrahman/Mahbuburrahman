// Inverted full-bleed philosophy band. Statement is Mahbubur's own About line
// from his LinkedIn profile (client-supplied source document) — not invented copy.
export default function PhilosophyBand() {
  return (
    <section className="philosophy-band" aria-labelledby="philosophy-label">
      <div className="container philosophy-inner">
        <p className="philosophy-marker" id="philosophy-label">
          03 / Philosophy
        </p>
        <blockquote className="philosophy-statement">
          <span className="philosophy-tick" aria-hidden="true">
            †
          </span>
          Creativity arises from the synergy of <em>logic</em> and <em>emotion</em>, forming an
          infinite realm of human potential.
          <span className="philosophy-tick" aria-hidden="true">
            †
          </span>
        </blockquote>
        <p className="philosophy-attribution">— Mahbubur Rahman, from his professional statement</p>
      </div>
    </section>
  )
}
