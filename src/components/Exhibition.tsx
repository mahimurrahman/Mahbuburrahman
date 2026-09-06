import type { WorkItem } from '../content/projects'

// Six exhibition compositions — no two alike. Every image is the actual
// Behance project cover, self-hosted. Metadata is small; imagery is large.

function Meta({ item }: { item: WorkItem }) {
  return (
    <p className="ex-meta">
      <span className="ex-accent">{item.category}</span>
      {item.year ? <span> · {item.year}</span> : null}
    </p>
  )
}

function BehanceLink({ item }: { item: WorkItem }) {
  return (
    <a href={item.externalUrl} target="_blank" rel="noreferrer noopener" className="ex-link">
      View on Behance <span aria-hidden="true">↗</span>
    </a>
  )
}

export function ExhibitionItem({ item, index }: { item: WorkItem; index: number }) {
  const num = String(index + 1).padStart(2, '0')
  const image = (
    <img src={item.image} alt={item.imageAlt} loading="lazy" className="ex-image" />
  )

  switch (item.composition) {
    case 'lead':
      return (
        <article className="ex ex-lead" id={item.slug}>
          <header className="ex-head">
            <p className="ex-number">{num}</p>
            <div>
              <Meta item={item} />
              <h3 className="ex-title">
                {item.titleLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h3>
              <p className="ex-desc">
                Bank Asia · Annual publication / information design
              </p>
            </div>
            <BehanceLink item={item} />
          </header>
          <div className="ex-frame">{image}</div>
        </article>
      )

    case 'spread':
      return (
        <article className="ex ex-spread" id={item.slug}>
          <div className="ex-frame">{image}</div>
          <div className="ex-spread-text">
            <p className="ex-number">{num}</p>
            <Meta item={item} />
            <h3 className="ex-title">
              {item.titleLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h3>
            <p className="ex-desc">Bank Asia · Cover &amp; publication design</p>
            <BehanceLink item={item} />
          </div>
        </article>
      )

    case 'identity':
      return (
        <article className="ex ex-identity" id={item.slug}>
          <header className="ex-head">
            <p className="ex-number">{num}</p>
            <div>
              <Meta item={item} />
              <h3 className="ex-title">
                {item.titleLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h3>
            </div>
          </header>
          <p className="ex-desc ex-desc-wide">
            Logo system · Mark construction · Typography · Applications
          </p>
          <div className="ex-frame ex-frame-tall">{image}</div>
          <BehanceLink item={item} />
        </article>
      )

    case 'typography':
      return (
        <article className="ex ex-typography" id={item.slug}>
          <header className="ex-head">
            <p className="ex-number">{num}</p>
            <div>
              <Meta item={item} />
              <p className="ex-desc">Letterforms as material — sculpted and photographed</p>
            </div>
            <BehanceLink item={item} />
          </header>
          <p className="ex-bangla" lang="bn" aria-hidden="true">
            {item.titleLines[0]}
          </p>
          <div className="ex-frame">{image}</div>
        </article>
      )

    case 'art':
      return (
        <article className="ex ex-art" id={item.slug}>
          <header className="ex-head">
            <p className="ex-number">{num}</p>
            <div>
              <Meta item={item} />
              <h3 className="ex-title">
                {item.titleLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h3>
              <p className="ex-desc">Graphite on paper — traditional medium</p>
            </div>
            <BehanceLink item={item} />
          </header>
          <div className="ex-frame ex-frame-dark">{image}</div>
        </article>
      )

    case 'gallery':
    default:
      return (
        <article className="ex ex-gallery" id={item.slug}>
          <header className="ex-head">
            <p className="ex-number">{num}</p>
            <div>
              <Meta item={item} />
              <h3 className="ex-title">
                {item.titleLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h3>
            </div>
            <BehanceLink item={item} />
          </header>
          <div className="ex-frame">{image}</div>
        </article>
      )
  }
}
