import { site } from '../content/site'

// Hero = luxury editorial cover. Minimal information, huge typography,
// substantial negative space. The portrait appears as an art object — the
// illustrated self-portrait from Mahbubur's own Behance banner — not an avatar.
export default function Hero() {
  return (
    <section className="hero container">
      <span className="hero-watermark" lang="bn" aria-hidden="true">
        মাহবুব
      </span>

      <figure className="hero-portrait" aria-label="Illustrated self-portrait from Mahbubur Rahman's Behance profile">
        <img src="/images/portrait-mark.webp" alt="" loading="eager" width={230} height={280} />
        <figcaption lang="bn" aria-hidden="true">
          {site.nameBengali}
        </figcaption>
      </figure>

      <div className="hero-cover">
        <p className="hero-kicker">{site.title}</p>
        <h1 className="hero-title">
          Mahbubur
          <br />
          Rahman
        </h1>
        <p className="hero-support">{site.hero.support}</p>
      </div>

      <ul className="hero-meta" aria-label="Key facts">
        {site.hero.meta.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </section>
  )
}
