import { site } from '../content/site'

// Slow, restrained discipline marquee. Decorative — the same information
// exists in the Services section.
export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((set) => (
          <div className="marquee-set" key={set} aria-hidden={set === 1}>
            {site.marquee.map((name) => (
              <span className="marquee-item" key={`${set}-${name}`}>
                {name}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
