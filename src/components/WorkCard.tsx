import type { WorkItem } from '../content/projects'

// Typographic cover instead of imagery: real portfolio images are only added
// once Mahbubur supplies approved assets. Pending items are visibly flagged
// and deliberately not linked (client brief — sourced content only).
// variant "lead"   = large 16:10 card with metadata aside (homepage opener)
// variant "stagger" = staggered support card
export default function WorkCard({
  item,
  variant,
}: {
  item: WorkItem
  variant?: 'default' | 'lead' | 'stagger'
}) {
  const isPending = item.source === 'pending'
  const variantClass = variant && variant !== 'default' ? ` work-card-${variant}` : ''

  const cover = (
    <div className={`work-cover bucket-${slugify(item.bucket)}`}>
      <span className="work-cover-bucket">{item.bucket}</span>
      <span className="work-cover-title">
        {item.title}
        {item.year ? <sup>{item.year}</sup> : null}
      </span>
      <span className="work-cover-foot">
        {isPending ? (
          <span className="pending-tag">Pending rights confirmation</span>
        ) : (
          <span className="work-cover-link">
            View on Behance <span aria-hidden="true">↗</span>
          </span>
        )}
      </span>
    </div>
  )

  const meta = (
    <div className="work-meta">
      <p className="work-description">{item.description}</p>
      <ul className="work-chips" aria-label="Project metadata">
        <li className="work-chip">{item.bucket}</li>
        {item.year && <li className="work-chip">{item.year}</li>}
        <li className="work-chip">{item.role}</li>
        <li className="work-chip work-chip-wide">{item.deliverables.join(' · ')}</li>
      </ul>
    </div>
  )

  return (
    <article className={`work-card${isPending ? ' is-pending' : ''}${variantClass}`}>
      {variant === 'lead' ? (
        <div className="lead-layout">
          <div className="lead-cover">
            {isPending ? (
              cover
            ) : (
              <a
                href={item.externalUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="work-card-link"
                aria-label={`${item.title} — view on Behance`}
              >
                {cover}
              </a>
            )}
          </div>
          <div className="lead-aside">
            <h3 className="work-heading">{item.title}</h3>
            {meta}
            {!isPending && (
              <a
                href={item.externalUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="text-link"
              >
                View on Behance <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      ) : (
        <>
          {isPending ? (
            cover
          ) : (
            <a
              href={item.externalUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="work-card-link"
              aria-label={`${item.title} — view on Behance`}
            >
              {cover}
            </a>
          )}
          {meta}
        </>
      )}
    </article>
  )
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z]+/g, '-').replace(/(^-|-$)/g, '')
}
